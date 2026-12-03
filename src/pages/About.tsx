import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/layout/Breadcrumbs';

export default function About() {
  return (
    <>
      <Breadcrumbs />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          About AHADEX Tools
        </h1>

        <div className="mt-8 space-y-5 text-sm leading-relaxed text-slate-700">
          <p>
            AHADEX Tools (<span className="font-medium text-slate-900">https://ahadex.online</span>)
            is an independently maintained collection of free, browser-based file and document
            utilities built with one core principle:{' '}
            <strong>your files never leave your device to be processed on remote servers</strong>.
          </p>

          <p>
            Traditional online tools upload your images or documents to third-party servers, process
            them remotely, and send a download back. AHADEX takes a local-first approach: every
            utility runs inside your own browser using standard Web APIs. Your files are processed
            directly on your device with zero server uploads.
          </p>

          <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
            Why We Built This
          </h2>
          <p>
            We wanted practical image, PDF, and CV creation tools that work cleanly without forcing
            account signups, uploading sensitive documents to unknown servers, or locking basic
            exports behind paywalls and watermarks.
          </p>

          <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">How It Works</h2>
          <p>
            When you open an AHADEX utility, all processing executes inside your browser tab: image
            compression and resizing run via the Canvas API in isolated Web Workers, AI background
            removal executes client-side WebAssembly inference via{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">onnxruntime-web</code>, and
            PDF compression, merging, splitting, image-to-PDF conversion, and CV PDF generation use{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">pdf-lib</code> directly in
            local memory.
          </p>

          <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
            Local Storage &amp; CV Maker Transparency
          </h2>
          <p>
            All image and PDF file conversion tools discard processed buffers as soon as you reset
            or close the tab. To protect your editing progress against accidental refreshes, our{' '}
            <strong>CV Maker</strong> tool automatically saves your active CV draft—including any
            optional portrait photo converted to a local JPEG/PNG data URL—strictly inside your
            device&apos;s browser{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">localStorage</code> (never on
            AHADEX servers). You can erase that draft anytime via the <strong>Reset Draft</strong>{' '}
            button or browser site-data settings, and we recommend resetting drafts before leaving a
            shared computer.
          </p>

          <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
            What We Don&apos;t Do
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>We don&apos;t upload your files, images, or CV drafts to any remote server</li>
            <li>We don&apos;t store your files or document metadata on AHADEX servers</li>
            <li>We don&apos;t require account registration or user logins</li>
            <li>We don&apos;t stamp watermarks onto your downloads</li>
            <li>We don&apos;t sell personal data or processed documents</li>
          </ul>

          <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
            Engineering &amp; Sustainability
          </h2>
          <p>
            Each tool on AHADEX Tools is built as a self-contained module with explicit file-size
            and memory limits, automated unit and browser end-to-end tests, and clear usage
            documentation. Core utilities remain free without paywalls; optional, consent-gated
            advertising helps cover domain and hosting costs.
          </p>

          <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
            Identity &amp; Contact
          </h2>
          <p>
            Questions, bug reports, or compliance feedback? Email{' '}
            <a
              href="mailto:contact@ahadex.online"
              className="font-medium text-brand-700 underline hover:text-brand-800"
            >
              contact@ahadex.online
            </a>
            , visit our{' '}
            <Link
              to="/contact/"
              className="font-medium text-brand-700 underline hover:text-brand-800"
            >
              contact page
            </Link>
            , inspect the open-source codebase on{' '}
            <a
              href="https://github.com/mdahadvi91/ahadex-tools-v2"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-700 underline hover:text-brand-800"
            >
              GitHub
            </a>
            , or review our{' '}
            <Link
              to="/privacy-policy/"
              className="font-medium text-brand-700 underline hover:text-brand-800"
            >
              privacy policy
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
