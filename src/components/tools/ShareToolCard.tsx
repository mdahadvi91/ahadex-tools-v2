import { useState } from 'react';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS, interpolateTemplate } from '../../i18n/translations/common';

interface ShareToolCardProps {
  readonly title: string;
  readonly path: string;
  readonly summary: string;
}

const ORIGIN = 'https://ahadex.online';

function normalizeShareUrl(routePath: string): string {
  if (routePath === '/') return `${ORIGIN}/`;
  return `${ORIGIN}/${routePath.replace(/^\/+|\/+$/g, '')}/`;
}

export default function ShareToolCard({ title, path, summary }: ShareToolCardProps) {
  const { locale, localizePath } = useLocale();
  const t = COMMON_TRANSLATIONS[locale].shareCard;
  const brand = COMMON_TRANSLATIONS[locale].brand;
  const brandFull = `${brand.primary} ${brand.secondary}`;
  const [copied, setCopied] = useState(false);

  const shareUrl = normalizeShareUrl(localizePath(path));
  const shareText = `${title} — ${brandFull} — ${summary}`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(shareText);

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: `${title} — ${brandFull}`,
        text: shareText,
        url: shareUrl,
      });
    } catch {
      // User dismissed native share sheet.
    }
  };

  const channels = [
    {
      label: t.whatsappLabel,
      href: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
      ariaLabel: interpolateTemplate(t.shareOnChannelTemplate, {
        title,
        channel: t.whatsappLabel,
      }),
    },
    {
      label: t.twitterLabel,
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      ariaLabel: interpolateTemplate(t.shareOnChannelTemplate, {
        title,
        channel: t.twitterLabel,
      }),
    },
    {
      label: t.linkedinLabel,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      ariaLabel: interpolateTemplate(t.shareOnChannelTemplate, {
        title,
        channel: t.linkedinLabel,
      }),
    },
    {
      label: t.redditLabel,
      href: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodeURIComponent(
        `${title} — ${t.redditTitleSuffix}`,
      )}`,
      ariaLabel: interpolateTemplate(t.shareOnChannelTemplate, {
        title,
        channel: t.redditLabel,
      }),
    },
  ];

  return (
    <section
      aria-label={`${t.ariaPrefix} ${title}`}
      className="ahadex-panel-glass rounded-2xl border p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-sm font-bold text-slate-900">
            {t.headingPrefix} {title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">{t.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {canNativeShare && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="ahadex-btn inline-flex h-9 items-center justify-center rounded-xl bg-gradient-to-r from-brand-600 to-sky-600 px-3.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:from-brand-700 hover:to-sky-700 active:scale-[0.98]"
            >
              {t.shareNative}
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="ahadex-btn inline-flex h-9 items-center justify-center rounded-xl border border-white/75 bg-white/52 px-3.5 text-xs font-semibold text-slate-900 whitespace-nowrap shrink-0 transition-all duration-150 hover:border-sky-300 hover:bg-white/85 active:scale-[0.98]"
          >
            {copied ? t.linkCopied : t.copyLink}
          </button>

          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={channel.ariaLabel}
              className="ahadex-btn inline-flex h-9 items-center justify-center rounded-xl border border-white/75 bg-white/48 px-3 text-xs font-medium text-slate-900 whitespace-nowrap shrink-0 transition-all duration-150 hover:border-sky-300 hover:bg-white/85 hover:text-brand-700 active:scale-[0.98]"
            >
              {channel.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
