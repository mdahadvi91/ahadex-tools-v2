/**
 * Accessible founder/author attribution card rendered on About, Guide, and Tool pages.
 * Keeps editorial responsibility clear with real contact and social links (EN / BN / AR RTL).
 */

import { Link } from 'react-router-dom';
import { FOUNDER_PROFILE } from '../../config/author';
import { useLocale } from '../../i18n/context';

export interface AuthorCardProps {
  readonly variant?: 'full' | 'compact';
  readonly id?: string;
}

export default function AuthorCard({ variant = 'compact', id }: AuthorCardProps) {
  const { locale, localizePath } = useLocale();
  const copy = FOUNDER_PROFILE.locales[locale];
  const isFull = variant === 'full';
  const headingId = id ? `${id}-heading` : isFull ? 'founder-profile-heading' : undefined;

  const links = [
    {
      label: copy.contactEmailLabel,
      href: `mailto:${FOUNDER_PROFILE.email}`,
      external: false,
      ariaLabel: `${copy.contactEmailLabel}: ${FOUNDER_PROFILE.email}`,
    },
    {
      label: copy.whatsappLabel,
      href: FOUNDER_PROFILE.whatsappUrl,
      external: true,
      ariaLabel: `${copy.whatsappLabel}: ${FOUNDER_PROFILE.phone}`,
    },
    {
      label: copy.linkedinLabel,
      href: FOUNDER_PROFILE.socialLinks.linkedin,
      external: true,
      ariaLabel: `${FOUNDER_PROFILE.name} on LinkedIn`,
    },
    {
      label: copy.githubLabel,
      href: FOUNDER_PROFILE.socialLinks.github,
      external: true,
      ariaLabel: `${FOUNDER_PROFILE.name} on GitHub`,
    },
    {
      label: copy.facebookLabel,
      href: FOUNDER_PROFILE.socialLinks.facebook,
      external: true,
      ariaLabel: `${FOUNDER_PROFILE.name} on Facebook`,
    },
  ];

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      aria-label={headingId ? undefined : `${copy.compactLabel} ${FOUNDER_PROFILE.name}`}
      data-testid={isFull ? 'founder-profile-card' : 'author-byline-card'}
      className={
        isFull
          ? 'rounded-2xl border border-[#e6e2d8] bg-white/85 p-5 shadow-xs sm:p-6'
          : 'mt-8 rounded-2xl border border-[#e6e2d8] bg-[#faf8f5]/90 p-4 sm:p-5'
      }
    >
      <div
        className={`flex flex-col gap-4 ${isFull ? 'sm:flex-row sm:items-start' : 'sm:flex-row sm:items-center'}`}
      >
        <img
          src={FOUNDER_PROFILE.imagePath}
          alt={FOUNDER_PROFILE.name}
          width={FOUNDER_PROFILE.imageWidth}
          height={FOUNDER_PROFILE.imageHeight}
          loading="lazy"
          decoding="async"
          className={`shrink-0 rounded-full border-2 border-white bg-[#f7f7ef] object-cover object-top shadow-sm ${
            isFull ? 'h-24 w-24 sm:h-28 sm:w-28' : 'h-16 w-16'
          }`}
        />

        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
            {isFull ? copy.cardEyebrow : copy.compactLabel}
          </p>

          {isFull ? (
            <h2 id={headingId} className="mt-1 font-display text-2xl font-bold text-slate-900">
              {FOUNDER_PROFILE.name}
            </h2>
          ) : (
            <p className="mt-0.5 font-display text-base font-bold text-slate-900">
              {FOUNDER_PROFILE.name}
            </p>
          )}

          <p className="mt-0.5 text-sm font-medium text-slate-800">{copy.role}</p>
          <p className="mt-0.5 text-xs text-slate-600">{copy.locationLabel}</p>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            {isFull ? copy.fullBio : copy.shortBio}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {!isFull && (
              <Link
                to={localizePath('/about/#founder')}
                className="inline-flex min-h-8 items-center rounded-lg border border-brand-200 bg-white px-3 py-1 text-xs font-semibold text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
              >
                {copy.viewProfileLabel}
              </Link>
            )}
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                aria-label={link.ariaLabel}
                className="inline-flex min-h-8 items-center rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-700"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
