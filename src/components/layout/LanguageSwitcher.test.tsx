import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { LocaleProvider } from '../../i18n/context';
import Header from './Header';

describe('Header LanguageSwitcher integration', () => {
  afterEach(() => {
    document.body.replaceChildren();
    document.head.querySelectorAll('link[data-ahadex-locale-font]').forEach((el) => el.remove());
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  });

  it('renders LanguageSwitcher beside search and preserves deep tool route across EN/BN/AR', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);

    flushSync(() => {
      root.render(
        <MemoryRouter initialEntries={['/merge-pdf/']}>
          <LocaleProvider>
            <Routes>
              <Route path="*" element={<Header />} />
            </Routes>
          </LocaleProvider>
        </MemoryRouter>,
      );
    });

    const switcherWrap = container.querySelector('[data-testid="language-switcher"]');
    expect(switcherWrap).not.toBeNull();
    const toggleBtn = switcherWrap?.querySelector('button');
    expect(toggleBtn).not.toBeNull();
    expect(toggleBtn?.textContent).toContain('EN');

    flushSync(() => {
      toggleBtn?.click();
    });

    const links = Array.from(switcherWrap?.querySelectorAll('a') ?? []);
    const bnLink = links.find((a) => a.textContent?.includes('বাংলা'));
    const arLink = links.find((a) => a.textContent?.includes('العربية'));

    expect(bnLink?.getAttribute('href')).toBe('/bn/merge-pdf/');
    expect(arLink?.getAttribute('href')).toBe('/ar/merge-pdf/');

    flushSync(() => {
      arLink?.dispatchEvent(
        new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }),
      );
    });
    await new Promise((resolve) => setTimeout(resolve, 25));

    expect(document.documentElement.lang).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
    expect(switcherWrap?.querySelector('button')?.textContent).toContain('عربي');
    expect(document.head.querySelector('link[data-ahadex-locale-font="ar"]')).not.toBeNull();

    flushSync(() => {
      root.unmount();
    });
  });
});
