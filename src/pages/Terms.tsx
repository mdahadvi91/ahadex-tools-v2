import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/layout/Breadcrumbs';

export default function Terms() {
  return (
    <>
      <Breadcrumbs />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs text-slate-600">Last updated: December 2026</p>

        <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-700">
          <p>
            By accessing or using AHADEX Tools (
            <span className="font-medium text-slate-900">https://ahadex.online</span>), you agree to
            these Terms of Service. If you do not agree, please discontinue use of the site.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            1. Use of Service
          </h2>
          <p>
            AHADEX Tools provides free, client-side browser utilities for image processing, PDF
            manipulation, and CV building. You may use them for personal or commercial workflows,
            subject to these terms.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            2. Acceptable Use
          </h2>
          <p>You agree not to use AHADEX Tools to:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Process files you do not have legal rights or permission to handle</li>
            <li>Process illegal material, malware, or copyright-infringing content</li>
            <li>Attempt to disrupt, scrape abusively, or exploit site infrastructure</li>
            <li>Interfere with other visitors&apos; access to the service</li>
          </ul>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">3. No Warranty</h2>
          <p>
            All tools are provided &quot;as is&quot; without warranties of any kind, express or
            implied. We do not guarantee uninterrupted availability or fitness for a particular
            regulatory or hiring purpose.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            4. Local Processing, Drafts &amp; Limitation of Liability
          </h2>
          <p>
            AHADEX Tools executes operations locally inside your browser without storing your files
            on remote servers. Any optional CV Maker draft saved in browser{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code> remains
            solely on your device and may be lost if browser storage is cleared or inaccessible on
            another device. We are not liable for data loss, file corruption, or consequential
            damages; always export your finished files and retain backups of originals.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            5. Intellectual Property
          </h2>
          <p>
            The AHADEX Tools brand, interface, and original documentation are protected under
            applicable copyright law. Documents, images, and CVs you generate remain 100% yours.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            6. Changes to Service &amp; Terms
          </h2>
          <p>
            We may modify, add, or discontinue tools and update these terms as the site evolves.
            Continued use after updates are posted constitutes acceptance of the revised terms.
          </p>

          <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
            7. Contact &amp; Legal Notices
          </h2>
          <p>
            For legal, copyright, or compliance inquiries regarding AHADEX Tools (
            <span className="font-medium text-slate-900">https://ahadex.online</span>), contact{' '}
            <a
              href="mailto:legal@ahadex.online"
              className="text-slate-900 underline hover:text-slate-700"
            >
              legal@ahadex.online
            </a>{' '}
            or{' '}
            <a
              href="mailto:contact@ahadex.online"
              className="text-slate-900 underline hover:text-slate-700"
            >
              contact@ahadex.online
            </a>
            , or reach us via the{' '}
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
