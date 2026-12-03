import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/layout/Breadcrumbs';

export default function Disclaimer() {
  return (
    <>
      <Breadcrumbs />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Disclaimer
        </h1>
        <p className="mt-2 text-xs text-slate-600">Last updated: December 2026</p>

        <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-700">
          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            General Information
          </h2>
          <p>
            The utilities and guides on AHADEX Tools (
            <span className="font-medium text-slate-900">https://ahadex.online</span>) are provided
            for general informational and practical productivity use. While we build and test each
            utility carefully, we make no warranties regarding completeness, accuracy, or fitness
            for specialized legal, print, or archival workflows.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            Client-Side File Processing &amp; Local Drafts
          </h2>
          <p>
            All file tools run locally inside your browser with zero server uploads. Image and PDF
            conversion utilities hold buffers only transiently in browser memory, whereas our CV
            Maker optionally keeps your active draft and portrait data URL inside your device&apos;s
            browser <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code>{' '}
            so you do not lose unsaved edits.{' '}
            <strong>Always keep backups of original files and export completed CVs as PDFs</strong>,
            because clearing browser data removes locally stored drafts.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            No Professional Advice
          </h2>
          <p>
            Nothing on this site constitutes legal, hiring, financial, or compliance advice. Sample
            CV text and industry templates are illustrative starters meant to be customized with
            your real credentials.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">External Links</h2>
          <p>
            Our pages may link to external standards, documentation, or partner policies. We do not
            control or assume responsibility for external websites.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">Advertising</h2>
          <p>
            AHADEX Tools may display advertising (such as Google AdSense) only when approved,
            configured, and enabled by your consent preferences. Third-party ads do not represent
            endorsements by AHADEX Tools.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            No Guarantee of Availability
          </h2>
          <p>
            We do not guarantee uninterrupted uptime; pages may occasionally be updated or
            temporarily unavailable during maintenance.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">Contact</h2>
          <p>
            Questions about this disclaimer? Email{' '}
            <a
              href="mailto:contact@ahadex.online"
              className="text-slate-900 underline hover:text-slate-700"
            >
              contact@ahadex.online
            </a>{' '}
            or visit our{' '}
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
