import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { openConsentPreferences } from '../platform/consent';

export default function CookiePolicy() {
  return (
    <>
      <Breadcrumbs />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Cookie &amp; Storage Policy
        </h1>
        <p className="mt-2 text-xs text-slate-600">Last updated: December 2026</p>

        <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-700">
          <p>
            This policy explains how AHADEX Tools (
            <span className="font-medium text-slate-900">https://ahadex.online</span>) uses browser
            storage (<code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code>)
            and optional third-party cookies, and how your privacy choices control analytics and
            advertising scripts.
          </p>

          <div className="rounded-lg border border-[#e6e2d8] bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">Manage Your Preferences</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              Essential consent storage stays active so your choices are remembered. Optional
              analytics and advertising default to disabled until you explicitly allow them.
            </p>
            <button
              type="button"
              onClick={() => openConsentPreferences()}
              className="mt-3 rounded-md bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Manage Privacy Preferences
            </button>
          </div>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            Cookies &amp; Local Storage Explained
          </h2>
          <p>
            Cookies are small text files stored by your browser for websites or third-party scripts.
            Browser <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code>{' '}
            stores key-value state strictly on your device without sending it in HTTP request
            headers.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            Categories of Storage &amp; Cookies
          </h2>

          <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
            1. Essential &amp; Functional Browser Storage (Local Only)
          </h3>
          <p>
            AHADEX Tools uses browser{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code> strictly
            on your device for three client-side functions (never transmitted to our servers):
          </p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              <strong>
                Consent Preferences (
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">ahadex_consent_v1</code>
                ):
              </strong>{' '}
              Remembers whether you allowed or declined optional analytics and advertising.
            </li>
            <li>
              <strong>
                CV Maker Draft &amp; Optional Photo (
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  ahadex.cv-maker.draft.v2
                </code>
                ):
              </strong>{' '}
              Automatically saves your in-progress CV text, template/role selection, and any
              uploaded portrait photo (as a local JPEG/PNG data URL) inside your browser until you
              click <strong>Reset Draft</strong> or clear browser storage. Avoid leaving sensitive
              drafts on shared devices.
            </li>
            <li>
              <strong>
                Pinned Favorite Tools (
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  ahadex_favorite_tools_v1
                </code>
                ):
              </strong>{' '}
              Remembers tools you star so they appear first in your tool directory.
            </li>
          </ul>

          <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
            2. Optional Analytics Cookies (Disabled by Default)
          </h3>
          <p>
            Microsoft Clarity and optional Google Analytics remain disabled (zero tracking requests)
            until you grant analytics consent via the consent banner or preference panel. When
            analytics consent is granted:
          </p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              <strong>Microsoft Clarity:</strong> Loads the Clarity script and sets analytical
              cookies (such as{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">_clck</code> and{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">_clsk</code>) to measure
              aggregate navigation and UX heatmaps without inspecting local files or CV contents.
              Revoking analytics consent immediately triggers{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                clarity(&apos;consent&apos;, false)
              </code>{' '}
              (see the{' '}
              <a
                href="https://privacy.microsoft.com/privacystatement"
                className="text-slate-900 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Microsoft Privacy Statement
              </a>
              ).
            </li>
            <li>
              <strong>Google Analytics (when configured):</strong> Sends aggregate tool-usage counts
              without filenames or file contents via{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">gtag</code> (opt out via{' '}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                className="text-slate-900 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Analytics Opt-out
              </a>
              ).
            </li>
          </ul>

          <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
            3. Optional Advertising Cookies (Disabled by Default)
          </h3>
          <p>
            Google AdSense (
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">adsbygoogle.js</code>) never
            loads unless BOTH a verified publisher ID is configured for the deployment AND you
            explicitly enable optional advertising consent. When active, Google and its partners may
            use cookies to serve and measure ads. Manage personalization via{' '}
            <a
              href="https://adssettings.google.com/"
              className="text-slate-900 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Ad Settings
            </a>{' '}
            or{' '}
            <a
              href="https://www.aboutads.info/"
              className="text-slate-900 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              aboutads.info
            </a>
            .
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            Managing Cookies &amp; Storage in Your Browser
          </h2>
          <p>You can inspect, block, or clear cookies and site storage in your browser settings:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>Chrome:</strong> Settings → Privacy and security → Third-party cookies / Site
              data
            </li>
            <li>
              <strong>Firefox:</strong> Settings → Privacy &amp; Security → Cookies and Site Data
            </li>
            <li>
              <strong>Safari:</strong> Settings → Privacy → Manage Website Data
            </li>
            <li>
              <strong>Edge:</strong> Settings → Cookies and site permissions
            </li>
          </ul>
          <p className="mt-2">
            Blocking optional cookies or declining analytics/advertising never restricts any tool;
            every image, PDF, and CV tool continues to operate locally in your browser. Clearing{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code> clears
            your saved consent choice, pinned tools, and any unsaved CV Maker draft.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">Contact</h2>
          <p>
            Questions about storage or cookies? Email{' '}
            <a
              href="mailto:privacy@ahadex.online"
              className="text-slate-900 underline hover:text-slate-700"
            >
              privacy@ahadex.online
            </a>{' '}
            or{' '}
            <a
              href="mailto:contact@ahadex.online"
              className="text-slate-900 underline hover:text-slate-700"
            >
              contact@ahadex.online
            </a>
            , or read our{' '}
            <Link
              to="/privacy-policy/"
              className="font-medium text-brand-700 underline hover:text-brand-800"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
