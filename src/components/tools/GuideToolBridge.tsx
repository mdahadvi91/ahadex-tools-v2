/**
 * Calm inline call-to-action strip woven inside each tool's on-page guide.
 * Lets readers jump straight into the live interactive tool workspace from any
 * reading section while remembering their exact guide spot for one-tap return.
 */

import { useLocale } from '../../i18n/context';
import { jumpToToolWorkspace } from '../../lib/tool-guide';

export interface GuideToolBridgeProps {
  readonly slug: string;
  readonly variant?: 'inline' | 'endcap';
  readonly anchorId?: string;
  readonly stepNumber?: number;
  readonly stepLabel?: string;
}

const BRIDGE_COPY = {
  en: {
    inlineTitle: 'Try this step in the live tool',
    inlineDesc: 'Everything runs privately inside your browser. Your reading spot stays saved.',
    inlineBtn: 'Use Tool Now',
    endcapEyebrow: 'All-in-one workspace',
    endcapTitle: 'Ready to run your files right on this page?',
    endcapDesc:
      'No signup, no uploads, and no leaving this guide. Jump straight to the live tool above.',
    endcapBtn: 'Open Live Tool',
  },
  bn: {
    inlineTitle: 'এখনই লাইভ টুলে এই ধাপটি চেষ্টা করুন',
    inlineDesc: 'সব কাজ আপনার ব্রাউজারেই নিরাপদে হবে। পড়ার জায়গাটা মনে রাখা হবে।',
    inlineBtn: 'টুল ব্যবহার করুন',
    endcapEyebrow: 'একই পেজে টুল ও গাইড',
    endcapTitle: 'এখনই এই পেজেই নিজের ফাইল নিয়ে কাজ শুরু করবেন?',
    endcapDesc: 'কোনো লগইন বা আপলোড ছাড়াই সরাসরি উপরের লাইভ টুলে ফিরে যান।',
    endcapBtn: 'লাইভ টুলে যান',
  },
  ar: {
    inlineTitle: 'جرّب هذه الخطوة مباشرة في الأداة',
    inlineDesc: 'تتم المعالجة بالكامل داخل متصفحك بخصوصية تامة، ويتم حفظ موضع قراءتك.',
    inlineBtn: 'استخدم الأداة الآن',
    endcapEyebrow: 'الأداة والدليل في صفحة واحدة',
    endcapTitle: 'هل أنت جاهز لتطبيق الشرح على ملفاتك الآن؟',
    endcapDesc: 'بدون تسجيل أو رفع ملفات إلى الخادم—انتقل مباشرة إلى مساحة العمل أعلى الصفحة.',
    endcapBtn: 'افتح الأداة الآن',
  },
} as const;

export default function GuideToolBridge({
  slug,
  variant = 'inline',
  anchorId,
  stepNumber,
  stepLabel,
}: GuideToolBridgeProps) {
  const { locale } = useLocale();
  const copy = BRIDGE_COPY[locale];

  const handleJump = () => {
    const savedAnchor = anchorId
      ? {
          anchorId,
          label: stepLabel ?? anchorId,
          ...(stepNumber !== undefined ? { stepNumber } : {}),
        }
      : {
          anchorId: 'how-to-use-visual-guide',
          label: stepLabel ?? copy.inlineTitle,
        };
    jumpToToolWorkspace(slug, savedAnchor);
  };

  if (variant === 'endcap') {
    return (
      <div
        data-testid="guide-tool-endcap"
        className="mt-8 flex flex-col gap-4 rounded-2xl border border-brand-200/80 bg-gradient-to-br from-brand-50/90 via-white to-sky-50/75 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
      >
        <div className="min-w-0 max-w-xl">
          <p className="text-xs font-semibold text-brand-700">{copy.endcapEyebrow}</p>
          <p className="mt-1 font-display text-lg font-bold text-slate-900">{copy.endcapTitle}</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">{copy.endcapDesc}</p>
        </div>
        <button
          type="button"
          onClick={handleJump}
          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-xs transition-colors hover:bg-brand-700"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
          </svg>
          <span>{copy.endcapBtn}</span>
        </button>
      </div>
    );
  }

  return (
    <div
      data-testid="guide-inline-tool-bridge"
      className="my-6 flex flex-col gap-3 rounded-xl border border-[#e6e2d8] bg-[#faf8f5]/95 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-900">{copy.inlineTitle}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{copy.inlineDesc}</p>
      </div>
      <button
        type="button"
        onClick={handleJump}
        className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-brand-200 bg-white px-4 py-2 text-xs font-semibold text-brand-700 whitespace-nowrap transition-colors hover:border-brand-400 hover:bg-brand-50 sm:text-sm"
      >
        <svg
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
        <span>{copy.inlineBtn}</span>
      </button>
    </div>
  );
}
