import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { openConsentPreferences } from '../platform/consent';

export default function PrivacyPolicy() {
  return (
    <>
      <Breadcrumbs />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-slate-600">Last updated: December 2026</p>

        <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-700">
          <p>
            AHADEX Tools (<span className="font-medium text-slate-900">https://ahadex.online</span>,
            &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is an independent, privacy-first web
            utility platform. This policy explains accurately how client-side file processing, local
            browser storage (including CV Maker drafts), and optional third-party services operate
            on our site.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            1. Files You Process (Zero Server Upload)
          </h2>
          <p>
            <strong>
              We do not receive, upload, store, or inspect any files you process using our tools.
            </strong>{' '}
            Image compression, image resizing, AI background removal (via local WebAssembly), PDF
            manipulation (via client-side{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">pdf-lib</code>), and CV PDF
            generation run exclusively inside your browser memory and Web Workers. Your source files
            and generated outputs remain strictly on your device.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            2. Browser Storage (<code className="text-base">localStorage</code>) &amp; Operational
            Data
          </h2>
          <p>
            While we maintain zero user accounts and zero remote file databases, specific features
            save preferences or in-progress work locally inside your browser&apos;s{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code>:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>
                CV Maker Draft &amp; Portrait Photo Persistence (
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  ahadex.cv-maker.draft.v2
                </code>
                ):
              </strong>{' '}
              When you use our CV Maker tool, your selected template, profession preset, paper size
              preference, contact details, summary, work experience, education, skills, hobbies, and{' '}
              <strong>
                any optional profile photo you upload (stored locally as a JPEG or PNG data URL)
              </strong>{' '}
              are automatically saved in your browser&apos;s{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code>.{' '}
              <strong>
                This draft data is never uploaded to, transmitted to, or stored on AHADEX servers.
              </strong>{' '}
              It remains strictly inside your device&apos;s browser storage so accidental refreshes
              do not erase your edits.
            </li>
            <li>
              <strong>How to Delete or Clear Your CV Draft:</strong> You can permanently erase your
              saved CV draft and portrait photo at any time by clicking <strong>Reset Draft</strong>{' '}
              (and confirming <strong>Confirm Reset</strong>) inside the CV Maker editor toolbar,
              clicking <strong>Remove photo</strong> to delete only the uploaded image, or clearing
              website data /{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code> in your
              browser&apos;s privacy settings.
            </li>
            <li>
              <strong>Shared or Public Device Privacy Risk:</strong> Because browser{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code>{' '}
              persists across tab closures and browser restarts until manually cleared, anyone else
              using the same browser profile on a shared, work, school, or public computer could
              access or view your saved CV details and portrait photo if you leave them stored.
              Always click <strong>Reset Draft</strong> or clear site storage before leaving a
              shared device.
            </li>
            <li>
              <strong>Draft Loss When Clearing Browser Storage:</strong> Because CV drafts are
              stored exclusively on your current device and are never backed up or synced to our
              servers, clearing your browser cookies/site data, using private/incognito windows,
              uninstalling your browser, or switching devices will permanently delete or omit your
              saved draft.
            </li>
            <li>
              <strong>
                Local Consent Preferences (
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">ahadex_consent_v1</code>
                ):
              </strong>{' '}
              Stores your optional analytics and advertising consent choices along with a decision
              timestamp. Both optional categories default to off (
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">false</code>).
            </li>
            <li>
              <strong>
                Pinned Favorite Tools (
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  ahadex_favorite_tools_v1
                </code>
                ):
              </strong>{' '}
              Stores the list of tools you star/pin on the site so they stay pinned across visits on
              your current browser.
            </li>
            <li>
              <strong>No Automated Error Telemetry or File Logging:</strong> AHADEX Tools does not
              transmit client JavaScript error logs, filenames, or file contents to any external
              logging server.
            </li>
          </ul>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            3. Optional Third-Party Analytics, Advertising &amp; Infrastructure
          </h2>
          <p>
            Optional analytics and advertising remain disabled by default and only activate if both
            configured for a deployment and explicitly permitted by your consent settings:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Microsoft Clarity (consent-gated):</strong> Unless disabled in environment
              configuration, Microsoft Clarity is configured cleanly behind our consent gate. When
              you grant optional analytics consent, Clarity loads its tag and collects aggregate
              interaction metrics (page views, scroll depth, navigation heatmaps) to improve tool
              usability. Clarity never reads local file buffers, uploaded images, or CV PDF exports,
              and revoking analytics consent immediately signals{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                clarity(&apos;consent&apos;, false)
              </code>
              . See the{' '}
              <a
                href="https://privacy.microsoft.com/privacystatement"
                className="text-slate-900 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Microsoft Privacy Statement
              </a>
              .
            </li>
            <li>
              <strong>Google Analytics (optional, consent-gated):</strong> Only fires aggregate
              tool-usage events (without filenames or file contents) when a Measurement ID is
              configured and you have granted optional analytics consent (
              <a
                href="https://policies.google.com/privacy"
                className="text-slate-900 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Privacy Policy
              </a>
              ).
            </li>
            <li>
              <strong>Google AdSense (optional, consent-gated):</strong> Advertising slots inject
              Google AdSense scripts only when a verified publisher ID is configured and you have
              explicitly granted optional advertising consent. When active, Google and third-party
              vendors may use cookies to serve and measure ads based on prior visits. You can review{' '}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                className="text-slate-900 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                how Google uses data on partner sites
              </a>{' '}
              or manage personalized ad settings at{' '}
              <a
                href="https://adssettings.google.com/"
                className="text-slate-900 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Ad Settings
              </a>{' '}
              and{' '}
              <a
                href="https://www.aboutads.info/"
                className="text-slate-900 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                aboutads.info
              </a>{' '}
              (
              <a
                href="https://policies.google.com/technologies/ads"
                className="text-slate-900 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Ads Policy
              </a>
              ).
            </li>
            <li>
              <strong>Cloudflare Pages &amp; Google Fonts:</strong> Static assets are delivered via
              Cloudflare Pages, which processes standard HTTP request metadata (IP address and user
              agent) transiently at the network edge for DDoS protection, routing, and security (
              <a
                href="https://www.cloudflare.com/privacypolicy/"
                className="text-slate-900 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Cloudflare Privacy Policy
              </a>
              ). Typography stylesheets and font files are served via Google Fonts.
            </li>
          </ul>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            4. Cookies &amp; Privacy Controls
          </h2>
          <p>
            Essential site preferences and CV Maker drafts use browser{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code> rather
            than tracking cookies. Optional analytics or advertising scripts only set cookies if
            configured and explicitly enabled by your choice. You can review or update your choices
            anytime using{' '}
            <button
              type="button"
              onClick={() => openConsentPreferences()}
              className="font-medium text-brand-700 underline hover:text-brand-800"
            >
              Privacy &amp; Cookie Settings
            </button>{' '}
            or read our{' '}
            <Link
              to="/cookie-policy/"
              className="font-medium text-brand-700 underline hover:text-brand-800"
            >
              Cookie &amp; Storage Policy
            </Link>
            .
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">5. Your Rights</h2>
          <p>Depending on your jurisdiction, you have the right to:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Use every tool without enabling optional analytics or advertising</li>
            <li>Withdraw or customize consent preferences at any time</li>
            <li>
              Delete local CV Maker drafts via <strong>Reset Draft</strong> or clear browser site
              data and cookies via browser settings
            </li>
            <li>Lodge a complaint with your local data protection supervisory authority</li>
          </ul>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            6. Children&apos;s Privacy
          </h2>
          <p>
            Our tools are not directed at children under 13. We do not knowingly collect personal
            information from children.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            7. Changes to This Policy
          </h2>
          <p>
            We may update this policy when site features or integrations change. Updates will be
            published on this page with a revised update date.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            8. Operator Identity &amp; Contact
          </h2>
          <p>
            AHADEX Tools (<span className="font-medium text-slate-900">https://ahadex.online</span>)
            is an independently maintained web utility suite. For privacy or data questions, email{' '}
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
            , or visit our{' '}
            <Link
              to="/contact/"
              className="font-medium text-brand-700 underline hover:text-brand-800"
            >
              Contact page
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
