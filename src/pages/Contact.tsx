import { useState, type FormEvent } from 'react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { getEnvironment } from '../config/environment';
import { useLocale } from '../i18n/context';
import { interpolateTemplate } from '../i18n/translations/common';
import { LEGAL_TRANSLATIONS } from '../i18n/translations/legal';
import { serializeJsonLd } from '../lib/json-ld';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GMAIL_ADDRESS = 'mdahadvi99@gmail.com';
const WHATSAPP_DISPLAY = '+971507975837';
const WHATSAPP_URL = 'https://wa.me/971507975837';
const GITHUB_ISSUES_URL = 'https://github.com/mdahadvi91/ahadex-tools-v2/issues';
const CONTACT_UPDATED_DATE = '2026-12-21';

const CONTACT_META_COPY = {
  en: {
    lastUpdated: `Last updated: ${CONTACT_UPDATED_DATE}`,
    githubIssuesLabel: 'Public bug & feature tracker:',
    githubIssuesLinkText: 'Open an issue on GitHub',
    githubIssuesNote: 'for reproducible bugs, browser compatibility notes, or new tool requests.',
  },
  bn: {
    lastUpdated: `সর্বশেষ হালনাগাদ: ${CONTACT_UPDATED_DATE}`,
    githubIssuesLabel: 'পাবলিক বাগ ও ফিচার ট্র্যাকার:',
    githubIssuesLinkText: 'GitHub-এ একটি ইস্যু খুলুন',
    githubIssuesNote: 'পুনরুৎপাদনযোগ্য বাগ, ব্রাউজার সমস্যা বা নতুন টুলের অনুরোধের জন্য।',
  },
  ar: {
    lastUpdated: `آخر تحديث: ${CONTACT_UPDATED_DATE}`,
    githubIssuesLabel: 'متتبع الأخطاء والمزايا العام:',
    githubIssuesLinkText: 'افتح بلاغًا على GitHub',
    githubIssuesNote:
      'للأخطاء القابلة لإعادة الإنتاج أو ملاحظات توافق المتصفحات أو طلبات الأدوات الجديدة.',
  },
} as const;

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface PreparedDrafts {
  readonly mailtoHref: string;
  readonly gmailHref: string;
  readonly whatsappHref: string;
}

type TopicKey = 'bug' | 'feature' | 'privacy' | 'business';

export default function Contact() {
  const { descriptor, locale, localizePath } = useLocale();
  const t = LEGAL_TRANSLATIONS[locale].contact;
  const metaCopy = CONTACT_META_COPY[locale];

  const env = getEnvironment();
  const origin =
    env.siteUrl && env.siteUrl.startsWith('http')
      ? env.siteUrl.replace(/\/+$/, '')
      : 'https://ahadex.online';
  const pageUrl = `${origin}${localizePath('/contact/')}`;

  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: t.h1,
    description: t.intro,
    inLanguage: descriptor.htmlLang,
    dateModified: CONTACT_UPDATED_DATE,
    isPartOf: { '@id': `${origin}/#website` },
    publisher: { '@id': `${origin}/#organization` },
    mainEntity: {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'AHADEX Tools',
      url: `${origin}/`,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: GMAIL_ADDRESS,
          telephone: WHATSAPP_DISPLAY,
          url: pageUrl,
          availableLanguage: ['English', 'Bengali', 'Arabic'],
        },
      ],
    },
  };

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topicKey, setTopicKey] = useState<TopicKey>('bug');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [preparedDrafts, setPreparedDrafts] = useState<PreparedDrafts | null>(null);

  const selectedTopicLabel = t.form.topics[topicKey];

  const handleTopicChange = (nextValue: string) => {
    const matched = (Object.keys(t.form.topics) as TopicKey[]).find(
      (key) => t.form.topics[key] === nextValue,
    );
    if (matched) {
      setTopicKey(matched);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: ContactErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = t.form.errors.name;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = t.form.errors.email;
    }
    if (message.trim().length < 15) {
      nextErrors.message = t.form.errors.message;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedDrafts(null);
      return;
    }

    const rawSubject = interpolateTemplate(t.form.mailtoSubjectTemplate, {
      topic: selectedTopicLabel,
      name: name.trim(),
    });
    const rawBody = `${t.form.mailtoBodyNameLabel}: ${name.trim()}\n${t.form.mailtoBodyEmailLabel}: ${email.trim()}\n${t.form.mailtoBodyTopicLabel}: ${selectedTopicLabel}\n\n${message.trim()}`;
    const subject = encodeURIComponent(rawSubject);
    const body = encodeURIComponent(rawBody);
    const whatsappText = encodeURIComponent(`${rawSubject}\n\n${rawBody}`);

    setPreparedDrafts({
      mailtoHref: `mailto:${GMAIL_ADDRESS}?subject=${subject}&body=${body}`,
      gmailHref: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(GMAIL_ADDRESS)}&su=${subject}&body=${body}`,
      whatsappHref: `${WHATSAPP_URL}?text=${whatsappText}`,
    });
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactJsonLd) }}
      />
      <Breadcrumbs />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
        <div className="ahadex-panel-glass rounded-2xl border p-6 sm:p-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.h1}
          </h1>
          <p className="mt-2 text-xs text-slate-600">{metaCopy.lastUpdated}</p>

          <p className="mt-4 text-sm leading-relaxed text-slate-700">{t.intro}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <section
              aria-labelledby="contact-whatsapp-heading"
              className="flex flex-col justify-between rounded-xl border border-emerald-200/80 bg-emerald-50/48 p-6"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-700 text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
                      />
                    </svg>
                  </span>
                  <h2
                    id="contact-whatsapp-heading"
                    className="font-display text-lg font-bold text-slate-900"
                  >
                    {t.channels.whatsappTitle}
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {t.channels.whatsappDesc}
                </p>
                <p dir="ltr" className="mt-3 break-all text-base font-bold text-emerald-900">
                  {WHATSAPP_DISPLAY}
                </p>
              </div>
              <div className="mt-5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                >
                  {t.channels.whatsappBtn}
                </a>
              </div>
            </section>

            <section
              aria-labelledby="contact-gmail-heading"
              className="flex flex-col justify-between rounded-xl border border-white/75 bg-white/52 p-6"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-700 text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
                      />
                      <path strokeLinecap="round" strokeLinejoin="round" d="m22 8-10 6L2 8" />
                    </svg>
                  </span>
                  <h2
                    id="contact-gmail-heading"
                    className="font-display text-lg font-bold text-slate-900"
                  >
                    {t.channels.gmailTitle}
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {t.channels.gmailDesc}
                </p>
                <p dir="ltr" className="mt-3 break-all text-base font-bold text-slate-900">
                  {GMAIL_ADDRESS}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={`mailto:${GMAIL_ADDRESS}`}
                  className="inline-flex flex-1 items-center justify-center rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
                >
                  {t.channels.gmailMailtoBtn}
                </a>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(GMAIL_ADDRESS)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                >
                  {t.channels.gmailWebBtn}
                </a>
              </div>
            </section>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 space-y-5 rounded-xl border border-white/75 bg-white/46 p-6"
          >
            <h2 className="font-display text-lg font-semibold text-slate-900">{t.form.heading}</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-slate-800"
                >
                  {t.form.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs text-red-700">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-slate-800"
                >
                  {t.form.emailLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-red-700">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-xs font-semibold text-slate-800">
                {t.form.topicLabel}
              </label>
              <select
                id="contact-topic"
                value={selectedTopicLabel}
                onChange={(e) => handleTopicChange(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none"
              >
                <option value={t.form.topics.bug}>{t.form.topics.bug}</option>
                <option value={t.form.topics.feature}>{t.form.topics.feature}</option>
                <option value={t.form.topics.privacy}>{t.form.topics.privacy}</option>
                <option value={t.form.topics.business}>{t.form.topics.business}</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-slate-800"
              >
                {t.form.messageLabel}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                placeholder={t.form.messagePlaceholder}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none"
              />
              {errors.message && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-brand-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
              {t.form.submitBtn}
            </button>

            {preparedDrafts && (
              <div
                role="status"
                className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
              >
                <p className="font-semibold">{t.form.mailtoReadyHeading}</p>
                <p className="mt-1 text-xs text-emerald-800">{t.form.mailtoReadyBody}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={preparedDrafts.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    {t.form.whatsappSendBtn}
                  </a>
                  <a
                    href={preparedDrafts.mailtoHref}
                    className="inline-flex items-center rounded-md bg-brand-700 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800"
                  >
                    {t.form.mailtoOpenDraftBtn}
                  </a>
                  <a
                    href={preparedDrafts.gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    {t.form.gmailComposeBtn}
                  </a>
                </div>
              </div>
            )}
          </form>

          <div className="mt-10 space-y-4 text-sm leading-relaxed text-slate-700">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {t.operatorHeading}
            </h2>
            <p>
              {t.operatorPrefix}
              <span dir="ltr" className="font-medium text-slate-900">
                https://ahadex.online
              </span>
              {t.operatorSuffix}
            </p>
            <p>
              {t.whatsappContactLabel}{' '}
              <a
                dir="ltr"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-800 underline hover:text-emerald-900"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </p>
            <p>
              {t.gmailContactLabel}{' '}
              <a
                dir="ltr"
                href={`mailto:${GMAIL_ADDRESS}`}
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                {GMAIL_ADDRESS}
              </a>
            </p>
            <p>
              {metaCopy.githubIssuesLabel}{' '}
              <a
                href={GITHUB_ISSUES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                {metaCopy.githubIssuesLinkText}
              </a>{' '}
              {metaCopy.githubIssuesNote}
            </p>

            <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
              {t.categoriesHeading}
            </h2>
            <ul className="list-disc space-y-1.5 ps-5">
              <li>
                <strong>{t.cat1Label}</strong> {t.cat1BeforeWhatsapp}
                <a
                  dir="ltr"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-emerald-800 underline hover:text-emerald-900"
                >
                  {WHATSAPP_DISPLAY}
                </a>
                {t.cat1BetweenWhatsappAndGmail}
                <a
                  dir="ltr"
                  href={`mailto:${GMAIL_ADDRESS}`}
                  className="font-medium text-brand-700 underline hover:text-brand-800"
                >
                  {GMAIL_ADDRESS}
                </a>
                {t.cat1AfterGmail}
              </li>
              <li>
                <strong>{t.cat2Label}</strong> {t.cat2BeforeEmail}
                <a
                  dir="ltr"
                  href={`mailto:${GMAIL_ADDRESS}`}
                  className="font-medium text-brand-700 underline hover:text-brand-800"
                >
                  {GMAIL_ADDRESS}
                </a>
                {t.cat2AfterEmail}
              </li>
              <li>
                <strong>{t.cat3Label}</strong> {t.cat3BeforeEmail}
                <a
                  dir="ltr"
                  href={`mailto:${GMAIL_ADDRESS}`}
                  className="font-medium text-brand-700 underline hover:text-brand-800"
                >
                  {GMAIL_ADDRESS}
                </a>
                {t.cat3BetweenEmailAndWhatsapp}
                <a
                  dir="ltr"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-emerald-800 underline hover:text-emerald-900"
                >
                  {WHATSAPP_DISPLAY}
                </a>
                {t.cat3AfterWhatsapp}
              </li>
            </ul>

            <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
              {t.responseHeading}
            </h2>
            <p>{t.responseBody}</p>
          </div>
        </div>
      </div>
    </>
  );
}
