import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Contact from '../../pages/Contact';
import NotFound from '../../pages/NotFound';
import { resetConsentState, writeConsentState } from '../../platform/consent';
import { CLARITY_SCRIPT_ATTR } from '../../platform/analytics/clarity-loader';
import ClarityManager from '../analytics/ClarityManager';
import Header from '../layout/Header';
import AllToolsSection from '../sections/AllToolsSection';
import ToolSearch from '../tools/ToolSearch';
import Button from './Button';
import Dropzone from './Dropzone';
import ErrorMessage from './ErrorMessage';
import FileList from './FileList';
import ProgressBar from './ProgressBar';
import Spinner from './Spinner';
import ToastContainer, { dismissToast, showToast } from './Toast';

function setControlValue(
  element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
  value: string,
): void {
  const proto =
    element instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : element instanceof HTMLSelectElement
        ? HTMLSelectElement.prototype
        : HTMLInputElement.prototype;
  const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');
  descriptor?.set?.call(element, value);
  element.dispatchEvent(
    new Event(element instanceof HTMLSelectElement ? 'change' : 'input', { bubbles: true }),
  );
}

describe('Shared UI primitives, layout chrome, and support pages', () => {
  let container: HTMLDivElement | null = null;
  let root: Root | null = null;

  beforeEach(() => {
    window.localStorage.clear();
    resetConsentState();
    document.querySelectorAll(`script[${CLARITY_SCRIPT_ATTR}]`).forEach((el) => el.remove());
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    if (root) {
      flushSync(() => {
        root?.unmount();
      });
      root = null;
    }
    container?.remove();
    container = null;
    vi.restoreAllMocks();
    window.localStorage.clear();
    document.querySelectorAll(`script[${CLARITY_SCRIPT_ATTR}]`).forEach((el) => el.remove());
  });

  it('renders Button, Spinner, ProgressBar, ErrorMessage, FileList, and ToolSearch cleanly', () => {
    const onRemove = vi.fn();
    const onSearch = vi.fn();

    flushSync(() => {
      root?.render(
        <div>
          <Button variant="secondary" size="lg">
            Action Button
          </Button>
          <Spinner label="Processing locally..." size="lg" />
          <ProgressBar value={65} max={100} label="Working" />
          <ErrorMessage title="Upload Rejected" message="Only PNG or JPG files are allowed." />
          <ErrorMessage message={null} />
          <FileList
            files={[{ id: '1', name: 'photo.png', size: 2048, meta: '100x100', status: 'done' }]}
            onRemove={onRemove}
          />
          <FileList files={[]} />
          <ToolSearch value="pdf" onChange={onSearch} />
        </div>,
      );
    });

    expect(container?.textContent).toContain('Action Button');
    expect(container?.textContent).toContain('Processing locally...');
    expect(container?.textContent).toContain('65%');
    expect(container?.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe(
      '65',
    );
    expect(container?.querySelector('[role="alert"]')?.textContent).toContain('Upload Rejected');
    expect(container?.textContent).toContain('2.0 KB');

    const removeBtn = Array.from(container?.querySelectorAll('button') ?? []).find(
      (b) => b.textContent?.trim() === 'Remove',
    );
    removeBtn?.click();
    expect(onRemove).toHaveBeenCalledWith('1');

    const clearBtn = container?.querySelector(
      'button[aria-label="Clear search"]',
    ) as HTMLButtonElement;
    clearBtn.click();
    expect(onSearch).toHaveBeenCalledWith('');
  });

  it('handles Dropzone file selection, click browse, drag state, and Toast notifications', () => {
    const onFiles = vi.fn();

    flushSync(() => {
      root?.render(
        <>
          <Dropzone accept="image/png" multiple hint="Max 10 MB" onChange={onFiles} />
          <ToastContainer />
        </>,
      );
    });

    const input = container?.querySelector('input[type="file"]') as HTMLInputElement;
    const clickSpy = vi.spyOn(input, 'click').mockImplementation(() => {});
    const triggerBtn = container?.querySelector('button') as HTMLButtonElement;
    triggerBtn.click();
    expect(clickSpy).toHaveBeenCalledTimes(1);

    const sampleFile = new File(['abc'], 'sample.png', { type: 'image/png' });
    Object.defineProperty(input, 'files', { configurable: true, value: [sampleFile] });
    input.dispatchEvent(new Event('change', { bubbles: true }));
    expect(onFiles).toHaveBeenCalledWith([sampleFile]);

    let toastId = 0;
    flushSync(() => {
      toastId = showToast('Saved cleanly', 'success');
    });
    expect(container?.textContent).toContain('Saved cleanly');

    flushSync(() => {
      dismissToast(toastId);
    });
    expect(container?.textContent).not.toContain('Saved cleanly');
  });

  it('renders WhatsApp and Gmail channels, validates Contact form inputs, and generates WhatsApp/Gmail drafts', () => {
    flushSync(() => {
      root?.render(
        <MemoryRouter>
          <Contact />
        </MemoryRouter>,
      );
    });

    const directWaLink = container?.querySelector('a[href="https://wa.me/971507975837"]');
    const directMailLink = container?.querySelector('a[href="mailto:mdahadvi99@gmail.com"]');
    expect(directWaLink).not.toBeNull();
    expect(directMailLink).not.toBeNull();

    const form = container?.querySelector('form') as HTMLFormElement;
    flushSync(() => {
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });

    expect(container?.textContent).toContain('Please enter your name');
    expect(container?.textContent).toContain('Please enter a valid email address');
    expect(container?.textContent).toContain('at least 15 characters');

    const nameInput = container?.querySelector('#contact-name') as HTMLInputElement;
    const emailInput = container?.querySelector('#contact-email') as HTMLInputElement;
    const topicSelect = container?.querySelector('#contact-topic') as HTMLSelectElement;
    const messageArea = container?.querySelector('#contact-message') as HTMLTextAreaElement;

    flushSync(() => {
      setControlValue(nameInput, 'Tariq Hasan');
      setControlValue(emailInput, 'tariq@example.com');
      setControlValue(topicSelect, 'Privacy & Security');
      setControlValue(messageArea, 'Confirming CV Maker local draft deletion workflow.');
    });

    flushSync(() => {
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });

    const draftLink = Array.from(container?.querySelectorAll('a') ?? []).find((a) =>
      a.textContent?.includes('Open Email Draft'),
    );
    const waDraftLink = Array.from(container?.querySelectorAll('a') ?? []).find((a) =>
      a.textContent?.includes('Send via WhatsApp'),
    );
    const gmailDraftLink = Array.from(container?.querySelectorAll('a') ?? []).find(
      (a) =>
        a.textContent?.includes('Open in Gmail') &&
        a.getAttribute('href')?.includes(encodeURIComponent('Privacy & Security')),
    );

    expect(draftLink).toBeDefined();
    expect(draftLink?.getAttribute('href')).toContain('mailto:mdahadvi99@gmail.com?');
    expect(draftLink?.getAttribute('href')).toContain(encodeURIComponent('Privacy & Security'));
    expect(waDraftLink?.getAttribute('href')).toContain('https://wa.me/971507975837?text=');
    expect(gmailDraftLink?.getAttribute('href')).toContain(
      'https://mail.google.com/mail/?view=cm&fs=1&to=mdahadvi99%40gmail.com',
    );
  });

  it('renders Header quick search results, keyboard selection, mobile menu drawer, NotFound, and ClarityManager', () => {
    writeConsentState({ analytics: true, ads: false });

    flushSync(() => {
      root?.render(
        <MemoryRouter>
          <ClarityManager />
          <Header />
          <NotFound />
        </MemoryRouter>,
      );
    });

    expect(document.querySelector(`script[${CLARITY_SCRIPT_ATTR}="zkc26mkuvb"]`)).not.toBeNull();
    expect(container?.textContent).toContain('Page Not Found');

    const searchInput = container?.querySelector('#header-tool-search') as HTMLInputElement;
    flushSync(() => {
      setControlValue(searchInput, 'merge');
    });

    const listbox = container?.querySelector('#header-search-results');
    expect(listbox?.textContent).toContain('Merge PDF');

    flushSync(() => {
      searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
      searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    });
    expect(container?.querySelector('#header-search-results')).toBeNull();

    const menuButton = container?.querySelector(
      'button[aria-label="Toggle navigation menu"]',
    ) as HTMLButtonElement;
    flushSync(() => {
      menuButton.click();
    });
    const mobileMenu = container?.querySelector('#mobile-menu');
    expect(mobileMenu).not.toBeNull();

    const mobileSearch = mobileMenu?.querySelector('#mobile-tool-search') as HTMLInputElement;
    flushSync(() => {
      setControlValue(mobileSearch, 'cv');
    });
    expect(mobileMenu?.textContent).toContain('CV Maker');
  });

  it('filters AllToolsSection by category, resets unmatched searches, and preserves all 12 tools', () => {
    flushSync(() => {
      root?.render(
        <MemoryRouter>
          <AllToolsSection />
        </MemoryRouter>,
      );
    });

    const pdfTab = Array.from(container?.querySelectorAll('[role="tab"]') ?? []).find((t) =>
      t.textContent?.includes('PDF Tools'),
    ) as HTMLButtonElement;
    flushSync(() => {
      pdfTab.click();
    });
    expect(container?.querySelectorAll('[data-testid="tool-card"]').length).toBeGreaterThanOrEqual(
      3,
    );

    const searchInput = container?.querySelector(
      'input[aria-label="Search tools"]',
    ) as HTMLInputElement;
    flushSync(() => {
      setControlValue(searchInput, 'zzzz-no-match');
    });
    expect(container?.textContent).toContain('No tools matched');

    const resetBtn = Array.from(container?.querySelectorAll('button') ?? []).find((b) =>
      b.textContent?.includes('Reset'),
    );
    flushSync(() => {
      resetBtn?.click();
    });
    expect(container?.querySelectorAll('[data-testid="tool-card"]').length).toBe(12);
  });
});
