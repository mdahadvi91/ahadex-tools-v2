import { useState, type FormEvent } from 'react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { useLocale } from '../i18n/context';
import { interpolateTemplate } from '../i18n/translations/common';
import { LEGAL_TRANSLATIONS } from '../i18n/translations/legal';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

type TopicKey = 'bug' | 'feature' | 'privacy' | 'business';

export default function Contact() {
  const { locale } = useLocale();
  const t = LEGAL_TRANSLATIONS[locale].contact;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topicKey, setTopicKey] = useState<TopicKey>('bug');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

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
      setPreparedMailto(null);
      return;
    }

    const subject = encodeURIComponent(
      interpolateTemplate(t.form.mailtoSubjectTemplate, {
        topic: selectedTopicLabel,
        name: name.trim(),
      }),
    );
    const body = encodeURIComponent(
      `${t.form.mailtoBodyNameLabel}: ${name.trim()}\n${t.form.mailtoBodyEmailLabel}: ${email.trim()}\n${t.form.mailtoBodyTopicLabel}: ${selectedTopicLabel}\n\n${message.trim()}`,
    );
    setPreparedMailto(`mailto:contact@ahadex.online?subject=${subject}&body=${body}`);
  };

  return (
    <>
      <Breadcrumbs />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {t.h1}
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-slate-700">{t.intro}</p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-5 rounded-xl border border-slate-200 bg-slate-50/60 p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-800">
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
              <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-800">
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
            <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-800">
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
            className="inline-flex h-10 items-center justify-center rounded-lg bg-brand-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            {t.form.submitBtn}
          </button>

          {preparedMailto && (
            <div
              role="status"
              className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
            >
              <p className="font-semibold">{t.form.mailtoReadyHeading}</p>
              <p className="mt-1 text-xs text-emerald-800">{t.form.mailtoReadyBody}</p>
              <a
                href={preparedMailto}
                className="mt-3 inline-flex items-center rounded-md bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                {t.form.mailtoOpenDraftBtn}
              </a>
            </div>
          )}
        </form>

        <div className="mt-10 space-y-4 text-sm leading-relaxed text-slate-700">
          <h2 className="font-display text-xl font-semibold text-slate-900">{t.operatorHeading}</h2>
          <p>
            {t.operatorPrefix}
            <span dir="ltr" className="font-medium text-slate-900">
              https://ahadex.online
            </span>
            {t.operatorSuffix}
          </p>
          <p>
            {t.generalEmailLabel}{' '}
            <a
              dir="ltr"
              href="mailto:contact@ahadex.online"
              className="font-medium text-brand-700 underline hover:text-brand-800"
            >
              contact@ahadex.online
            </a>
          </p>
          <p>
            {t.businessEmailLabel}{' '}
            <a
              dir="ltr"
              href="mailto:business@ahadex.online"
              className="font-medium text-brand-700 underline hover:text-brand-800"
            >
              business@ahadex.online
            </a>
          </p>

          <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
            {t.categoriesHeading}
          </h2>
          <ul className="list-disc space-y-1.5 ps-5">
            <li>
              <strong>{t.cat1Label}</strong> {t.cat1BeforePath}
              <a
                dir="ltr"
                href="mailto:contact@ahadex.online"
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                contact@ahadex.online
              </a>
              {t.cat1BetweenPathAndGithub}
              <a
                href="https://github.com/mdahadvi91/ahadex-tools-v2/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                {t.cat1GithubLabel}
              </a>
              {t.cat1AfterGithub}
            </li>
            <li>
              <strong>{t.cat2Label}</strong> {t.cat2BeforeEmail}
              <a
                dir="ltr"
                href="mailto:privacy@ahadex.online"
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                privacy@ahadex.online
              </a>
              {t.cat2AfterEmail}
            </li>
            <li>
              <strong>{t.cat3Label}</strong> {t.cat3BeforeEmail}
              <a
                dir="ltr"
                href="mailto:legal@ahadex.online"
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                legal@ahadex.online
              </a>
              {t.cat3AfterEmail}
            </li>
          </ul>

          <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
            {t.responseHeading}
          </h2>
          <p>{t.responseBody}</p>
        </div>
      </div>
    </>
  );
}
