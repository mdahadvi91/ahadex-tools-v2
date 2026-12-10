import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { resetEnvironmentCacheForTesting } from '../../config/environment';
import {
  openConsentPreferences,
  readConsentState,
  resetConsentState,
} from '../../platform/consent';
import CookieConsentBanner from './CookieConsentBanner';

let container: HTMLDivElement | null = null;
let root: Root | null = null;
const originalCmpManaged = process.env.VITE_ADSENSE_CMP_MANAGED;

async function tick(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 0));
}

async function mountBanner(): Promise<HTMLDivElement> {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  flushSync(() => {
    root!.render(
      <MemoryRouter>
        <CookieConsentBanner />
      </MemoryRouter>,
    );
  });
  await tick();
  return container;
}

function findButtonByText(rootEl: HTMLElement, text: string): HTMLButtonElement {
  const buttons = Array.from(rootEl.querySelectorAll('button'));
  const match = buttons.find((btn) => btn.textContent?.trim() === text);
  if (!match) {
    throw new Error(`Button with text "${text}" not found.`);
  }
  return match;
}

describe('CookieConsentBanner', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetConsentState();
    delete process.env.VITE_ADSENSE_CMP_MANAGED;
    delete (window as Window & { __tcfapi?: unknown }).__tcfapi;
    resetEnvironmentCacheForTesting();
  });

  afterEach(() => {
    if (root) {
      flushSync(() => {
        root!.unmount();
      });
      root = null;
    }
    if (container) {
      container.remove();
      container = null;
    }
    window.localStorage.clear();
    resetConsentState();
    delete (window as Window & { __tcfapi?: unknown }).__tcfapi;
    if (originalCmpManaged === undefined) delete process.env.VITE_ADSENSE_CMP_MANAGED;
    else process.env.VITE_ADSENSE_CMP_MANAGED = originalCmpManaged;
    resetEnvironmentCacheForTesting();
  });

  it('renders nothing during SSR so client hydration matches initial markup cleanly', () => {
    const ssrHtml = renderToString(
      <MemoryRouter>
        <CookieConsentBanner />
      </MemoryRouter>,
    );
    expect(ssrHtml).toBe('');
  });

  it('keeps custom consent banner visible when VITE_ADSENSE_CMP_MANAGED=true without a verified active external TCF CMP', async () => {
    process.env.VITE_ADSENSE_CMP_MANAGED = 'true';
    resetEnvironmentCacheForTesting();

    const host = await mountBanner();
    expect(host.querySelector('[role="region"]')).not.toBeNull();
    expect(host.textContent).toContain('Your Privacy Preferences');
  });

  it('hides custom consent banner only when a Google-certified TCF v2.2 CMP actively manages GDPR consent', async () => {
    // Uncertified CMP ID -> banner MUST stay visible
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = (
      ...args: unknown[]
    ) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: 999999, gdprApplies: true }, true);
      }
    };
    const hostUncertified = await mountBanner();
    expect(hostUncertified.querySelector('[role="region"]')).not.toBeNull();
    flushSync(() => {
      root!.unmount();
    });
    root = null;
    hostUncertified.remove();
    container = null;
    resetConsentState();

    // Certified Google CMP (300) managing GDPR traffic -> custom banner hides
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = (
      ...args: unknown[]
    ) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: 300, gdprApplies: true }, true);
      } else if (command === 'addEventListener' && cb) {
        cb(
          {
            cmpId: 300,
            eventStatus: 'cmpuishown',
            gdprApplies: true,
            purpose: { consents: { '1': false } },
          },
          true,
        );
      }
    };

    const host = await mountBanner();
    expect(host.querySelector('[role="region"]')).toBeNull();
  });

  it('opens granular preferences on Customize without saving prematurely, then saves exact selections', async () => {
    const host = await mountBanner();
    expect(host.textContent).toContain('Your Privacy Preferences');
    expect(readConsentState().updatedAt).toBeNull();

    // Clicking Customize reveals toggles without writing consent
    flushSync(() => {
      findButtonByText(host, 'Customize').click();
    });

    expect(readConsentState().updatedAt).toBeNull();
    const panel = host.querySelector('#consent-preferences-panel');
    expect(panel).not.toBeNull();

    const essentialCheckbox = host.querySelector('#consent-essential') as HTMLInputElement;
    const analyticsCheckbox = host.querySelector('#consent-analytics') as HTMLInputElement;
    const adsCheckbox = host.querySelector('#consent-ads') as HTMLInputElement;

    expect(essentialCheckbox.checked).toBe(true);
    expect(essentialCheckbox.disabled).toBe(true);
    expect(analyticsCheckbox.checked).toBe(false);
    expect(adsCheckbox.checked).toBe(false);

    // Enable analytics only, keep ads disabled
    flushSync(() => {
      analyticsCheckbox.click();
    });
    expect(analyticsCheckbox.checked).toBe(true);
    expect(adsCheckbox.checked).toBe(false);

    flushSync(() => {
      findButtonByText(host, 'Save Preferences').click();
    });

    const saved = readConsentState();
    expect(saved.analytics).toBe(true);
    expect(saved.ads).toBe(false);
    expect(saved.updatedAt).not.toBeNull();
    expect(host.querySelector('[role="region"]')).toBeNull();
  });

  it('supports Accept All, Reject All, and reopening preferences via openConsentPreferences()', async () => {
    const host = await mountBanner();

    flushSync(() => {
      findButtonByText(host, 'Accept All').click();
    });
    expect(readConsentState().analytics).toBe(true);
    expect(readConsentState().ads).toBe(true);
    expect(host.querySelector('[role="region"]')).toBeNull();

    // Reopen preferences from anywhere (e.g., footer or cookie policy)
    flushSync(() => {
      openConsentPreferences();
    });
    await tick();

    expect(host.querySelector('#consent-preferences-panel')).not.toBeNull();
    expect((host.querySelector('#consent-analytics') as HTMLInputElement).checked).toBe(true);
    expect((host.querySelector('#consent-ads') as HTMLInputElement).checked).toBe(true);

    // Cancel closes without changing saved values
    flushSync(() => {
      findButtonByText(host, 'Cancel').click();
    });
    expect(readConsentState().ads).toBe(true);
    expect(host.querySelector('[role="region"]')).toBeNull();

    // Reopen and Reject All
    flushSync(() => {
      openConsentPreferences();
    });
    await tick();
    flushSync(() => {
      findButtonByText(host, 'Reject All').click();
    });
    expect(readConsentState().analytics).toBe(false);
    expect(readConsentState().ads).toBe(false);
  });
});
