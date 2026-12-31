/**
 * 4-Step Interactive QR Code Generator Wizard:
 * - Step 1: Optional Photo Select ONLY (+ Skip / Next)
 * - Step 2: 12 Payload Selector + Dynamic Input Fields + Live QR Preview (+ Back / Next)
 * - Step 3: Badge Drag/9-Side Position (when photo loaded) + Colors/Quality + Live Preview (+ Back / Next)
 * - Step 4: Final Review & Download ONLY (PNG / JPG / WebP / SVG / Copy Image + Back / Start Over)
 */

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent,
} from 'react';
import { useLocale } from '../../i18n/context';
import { validateSingleFile, type SingleFilePolicy } from '../../platform/security/file-policy';
import PayloadFields from './PayloadFields';
import {
  BADGE_PRESET_COORDS,
  DEFAULT_BADGE_PLACEMENT,
  buildQrPayload,
  composeBadgeCanvas,
  computeContrastRatio,
  createInitialPayloadState,
  formatExportFilename,
  getPayloadByteLength,
  isLowContrast,
  matchPreset,
  pointerToNormalizedPosition,
  readPhotoHeaderDimensions,
  renderExportBlob,
  renderQrToCanvas,
  triggerBlobDownload,
  validatePhotoDimensions,
} from './engine';
import { QR_CODE_GENERATOR_TRANSLATIONS } from './translations';
import type {
  AllPayloadState,
  BadgeCardStyle,
  BadgePlacement,
  BadgePreset,
  ExportFormat,
  PhotoSource,
  QrErrorCorrection,
  QrPayloadType,
  QrStyleOptions,
} from './types';

type WizardStep = 1 | 2 | 3 | 4;

const PHOTO_UPLOAD_POLICY: SingleFilePolicy = {
  maxBytes: 15 * 1024 * 1024,
  allowedMimeTypes: ['image/png', 'image/jpeg', 'image/webp'],
};

const PAYLOAD_ORDER: readonly QrPayloadType[] = [
  'url',
  'phone',
  'whatsapp',
  'text',
  'email',
  'sms',
  'wifi',
  'vcard',
  'location',
  'event',
  'social',
  'upi',
];

const PRESET_ORDER: readonly BadgePreset[] = [
  'top-left',
  'top-center',
  'top-right',
  'middle-left',
  'center',
  'middle-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
];

const COLOR_PRESETS: readonly { label: string; fg: string; bg: string }[] = [
  { label: 'Classic', fg: '#0f172a', bg: '#ffffff' },
  { label: 'Navy', fg: '#1e3a8a', bg: '#ffffff' },
  { label: 'Emerald', fg: '#065f46', bg: '#ffffff' },
  { label: 'Indigo', fg: '#312e81', bg: '#ffffff' },
  { label: 'Crimson', fg: '#9f1239', bg: '#ffffff' },
];

const DEFAULT_STYLE: QrStyleOptions = {
  foreground: '#0f172a',
  background: '#ffffff',
  margin: 2,
  errorCorrection: 'M',
  exportSize: 1024,
};

const WIZARD_COPY = {
  en: {
    steps: ['Photo', 'Payload', 'Style & Position', 'Download'] as const,
    stepNavAria: 'QR Code Generator steps',
    backBtn: 'Back',
    skipPhotoBtn: 'Skip Photo & Continue',
    nextToPayloadBtn: 'Next: Choose Payload',
    nextToStyleBtn: 'Next: Style & Position',
    nextToDownloadBtn: 'Next: Review & Download',
    editPayloadBtn: 'Edit Payload',
    startOverBtn: 'Start Over',
    step1Note:
      'Skip this step if you want a clean standalone QR code. Uploads never leave your browser.',
    step4Title: '4. Your QR Code is Ready — Download Below',
    step4Sub: 'Review your final preview and download in PNG, JPG, WebP, or vector SVG.',
    noPhotoStyleNote:
      'No photo selected (Standalone QR Mode). Go back to Step 1 anytime to add a photo badge.',
  },
  bn: {
    steps: ['ছবি', 'পেলোড', 'স্টাইল ও পজিশন', 'ডাউনলোড'] as const,
    stepNavAria: 'QR কোড জেনারেটর ধাপসমূহ',
    backBtn: 'পেছনে যান',
    skipPhotoBtn: 'ছবি ছাড়া এগিয়ে যান',
    nextToPayloadBtn: 'পরবর্তী: পেলোড বেছে নিন',
    nextToStyleBtn: 'পরবর্তী: স্টাইল ও পজিশন',
    nextToDownloadBtn: 'পরবর্তী: রিভিউ ও ডাউনলোড',
    editPayloadBtn: 'পেলোড পরিবর্তন করুন',
    startOverBtn: 'নতুন করে শুরু করুন',
    step1Note: 'শুধু পরিষ্কার QR কোড চাইলে এই ধাপটি স্কিপ করুন। ছবি কখনোই সার্ভারে আপলোড হয় না।',
    step4Title: '৪. আপনার QR কোড প্রস্তুত — নিচে ডাউনলোড করুন',
    step4Sub: 'ফাইনাল প্রিভিউ দেখে PNG, JPG, WebP বা SVG ফরম্যাটে ডাউনলোড করুন।',
    noPhotoStyleNote: 'কোনো ছবি সিলেক্ট করা হয়নি (শুধু QR মোড)। ছবি ব্যাজ যোগ করতে ধাপ ১-এ ফিরে যান।',
  },
  ar: {
    steps: ['الصورة', 'المحتوى', 'الموضع والتصميم', 'التحميل'] as const,
    stepNavAria: 'خطوات مولد رمز QR',
    backBtn: 'السابق',
    skipPhotoBtn: 'تخطي الصورة والمتابعة',
    nextToPayloadBtn: 'التالي: اختيار المحتوى',
    nextToStyleBtn: 'التالي: الموضع والتصميم',
    nextToDownloadBtn: 'التالي: المراجعة والتحميل',
    editPayloadBtn: 'تعديل المحتوى',
    startOverBtn: 'البدء من جديد',
    step1Note: 'تخطَّ هذه الخطوة للحصول على رمز QR مستقل فقط. لا تُرفع الصور إلى أي خادم.',
    step4Title: '4. رمز QR جاهز — حمّل النتيجة بالأسفل',
    step4Sub: 'راجع المعاينة النهائية ثم حمّل بصيغة PNG أو JPG أو WebP أو SVG.',
    noPhotoStyleNote:
      'لم يتم اختيار صورة (وضع QR المستقل). يمكنك العودة إلى الخطوة 1 لإضافة شارة على صورة.',
  },
} as const;

function makeInitialState(): AllPayloadState {
  const base = createInitialPayloadState();
  base.url.url = 'https://ahadex.online';
  return base;
}

export default function Tool() {
  const { locale } = useLocale();
  const ui = QR_CODE_GENERATOR_TRANSLATIONS[locale].ui;
  const wz = WIZARD_COPY[locale];

  const [step, setStep] = useState<WizardStep>(1);
  const [photo, setPhoto] = useState<PhotoSource | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const [activeType, setActiveType] = useState<QrPayloadType>('url');
  const [payloadState, setPayloadState] = useState<AllPayloadState>(makeInitialState);
  const [placement, setPlacement] = useState<BadgePlacement>(DEFAULT_BADGE_PLACEMENT);
  const [style, setStyle] = useState<QrStyleOptions>(DEFAULT_STYLE);

  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState<ExportFormat | null>(null);
  const [isDraggingBadge, setIsDraggingBadge] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);

  const payloadResult = useMemo(
    () => buildQrPayload(activeType, payloadState),
    [activeType, payloadState],
  );

  const byteLen = useMemo(
    () => (payloadResult.valid ? getPayloadByteLength(payloadResult.value) : 0),
    [payloadResult],
  );

  const contrastRatio = useMemo(
    () => computeContrastRatio(style.foreground, style.background),
    [style.foreground, style.background],
  );
  const lowContrast = isLowContrast(style.foreground, style.background);
  const activePreset = matchPreset(placement.x, placement.y);

  // Live preview rendering directly in browser memory whenever payload, photo, placement, or style changes.
  useEffect(() => {
    let cancelled = false;
    if (!payloadResult.valid) {
      return;
    }

    const timer = window.setTimeout(async () => {
      try {
        const canvas = photo
          ? await composeBadgeCanvas(payloadResult.value, photo, style, placement, 960)
          : await renderQrToCanvas(payloadResult.value, style, 560);
        if (!cancelled) {
          setPreviewDataUrl(canvas.toDataURL('image/png'));
          setRenderError(null);
        }
      } catch {
        if (!cancelled) {
          setRenderError(ui.errors.renderFailed);
          setPreviewDataUrl(null);
        }
      }
    }, 60);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [payloadResult, photo, placement, style, ui.errors.renderFailed]);

  const handlePayloadChange = useCallback(
    <K extends QrPayloadType>(type: K, patch: Partial<AllPayloadState[K]>) => {
      setPayloadState((prev) => ({
        ...prev,
        [type]: {
          ...prev[type],
          ...patch,
        },
      }));
    },
    [],
  );

  const loadPhotoFile = useCallback(
    (file: File | undefined) => {
      if (!file) return;
      const check = validateSingleFile(file, PHOTO_UPLOAD_POLICY);
      if (!check.valid) {
        const tooLarge = check.violations.some((v) => v.code === 'too-large');
        setPhotoError(tooLarge ? ui.photoErrorSize : ui.photoErrorType);
        return;
      }
      setPhotoError(null);
      void file
        .arrayBuffer()
        .then((buf) => {
          const header = readPhotoHeaderDimensions(new Uint8Array(buf));
          if (!header) {
            setPhotoError(ui.photoErrorType);
            return;
          }
          if (!validatePhotoDimensions(header.width, header.height)) {
            setPhotoError(ui.photoErrorSize);
            return;
          }
          const reader = new FileReader();
          reader.onload = () => {
            const dataUrl = typeof reader.result === 'string' ? reader.result : '';
            if (!dataUrl) return;
            const img = new Image();
            img.onload = () => {
              if (!validatePhotoDimensions(img.naturalWidth, img.naturalHeight)) {
                setPhotoError(ui.photoErrorSize);
                return;
              }
              setPhoto({
                fileName: file.name,
                dataUrl,
                width: img.naturalWidth,
                height: img.naturalHeight,
                fileSize: file.size,
              });
            };
            img.onerror = () => setPhotoError(ui.photoErrorType);
            img.src = dataUrl;
          };
          reader.onerror = () => setPhotoError(ui.photoErrorType);
          reader.readAsDataURL(file);
        })
        .catch(() => setPhotoError(ui.photoErrorType));
    },
    [ui.photoErrorSize, ui.photoErrorType],
  );

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    loadPhotoFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const updateBadgeFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      if (!photo || !previewContainerRef.current) return;
      const bounds = previewContainerRef.current.getBoundingClientRect();
      if (bounds.width <= 0 || bounds.height <= 0) return;
      const relX = ((clientX - bounds.left) / bounds.width) * photo.width;
      const relY = ((clientY - bounds.top) / bounds.height) * photo.height;
      const next = pointerToNormalizedPosition(relX, relY, photo.width, photo.height, placement);
      setPlacement((prev) => ({ ...prev, x: next.x, y: next.y }));
    },
    [photo, placement],
  );

  const handlePreviewPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (step !== 3 || !photo || !previewDataUrl) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDraggingBadge(true);
    updateBadgeFromPointer(e.clientX, e.clientY);
  };

  const handlePreviewPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingBadge) return;
    updateBadgeFromPointer(e.clientX, e.clientY);
  };

  const handlePreviewPointerUp = () => {
    setIsDraggingBadge(false);
  };

  const handleDownload = async (format: ExportFormat) => {
    if (!payloadResult.valid) return;
    setDownloading(format);
    try {
      const blob = await renderExportBlob(payloadResult.value, style, format, photo, placement);
      triggerBlobDownload(blob, formatExportFilename(activeType, Boolean(photo), format));
    } catch {
      setRenderError(ui.errors.renderFailed);
    } finally {
      setDownloading(null);
    }
  };

  const handleCopyImage = async () => {
    if (!payloadResult.valid || typeof ClipboardItem === 'undefined') return;
    try {
      const blob = await renderExportBlob(payloadResult.value, style, 'png', photo, placement);
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleResetActiveFields = () => {
    const empty = createInitialPayloadState();
    setPayloadState((prev) => ({ ...prev, [activeType]: empty[activeType] }));
  };

  const handleStartOver = () => {
    setPhoto(null);
    setPhotoError(null);
    setActiveType('url');
    setPayloadState(makeInitialState());
    setPlacement(DEFAULT_BADGE_PLACEMENT);
    setStyle(DEFAULT_STYLE);
    setStep(1);
  };

  const visiblePreviewUrl = payloadResult.valid ? previewDataUrl : null;
  const visibleRenderError = payloadResult.valid ? renderError : null;
  const activeErrorMessage =
    visibleRenderError ?? (payloadResult.errorKey ? ui.errors[payloadResult.errorKey] : null);

  const renderLivePreviewCard = (draggable: boolean) => (
    <section
      data-testid="qr-preview-pane"
      aria-label={ui.previewHeading}
      className="ahadex-panel-glass min-w-0 rounded-2xl border p-5 sm:p-6 lg:sticky lg:top-20"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-bold text-slate-900">{ui.previewHeading}</h2>
        <span className="rounded-md border border-brand-200 bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-800">
          {photo ? ui.previewBadgeMode : ui.previewStandaloneMode}
        </span>
      </div>

      <div
        ref={draggable ? previewContainerRef : undefined}
        onPointerDown={draggable ? handlePreviewPointerDown : undefined}
        onPointerMove={draggable ? handlePreviewPointerMove : undefined}
        onPointerUp={draggable ? handlePreviewPointerUp : undefined}
        onPointerCancel={draggable ? handlePreviewPointerUp : undefined}
        className={`relative mt-4 flex min-h-60 items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 bg-slate-100/80 p-3 select-none ${
          draggable && photo && visiblePreviewUrl ? 'cursor-move touch-none' : ''
        }`}
      >
        {visiblePreviewUrl ? (
          <img
            src={visiblePreviewUrl}
            alt={
              photo
                ? `${ui.previewBadgeMode} — ${ui.payloadLabels[activeType]}`
                : `${ui.previewStandaloneMode} — ${ui.payloadLabels[activeType]}`
            }
            draggable={false}
            className="max-h-[400px] w-auto rounded-lg object-contain shadow-sm"
          />
        ) : (
          <div className="px-4 py-10 text-center">
            <p className="font-display text-sm font-semibold text-slate-800">
              {ui.previewEmptyTitle}
            </p>
            <p className="mt-1 text-xs text-slate-600">{ui.previewEmptyHint}</p>
          </div>
        )}
      </div>

      {draggable && photo && visiblePreviewUrl && (
        <p className="mt-2.5 text-center text-xs font-medium text-brand-700">{ui.dragHint}</p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        {lowContrast ? (
          <p role="alert" className="font-medium text-amber-800">
            {ui.contrastWarning} ({contrastRatio.toFixed(1)}:1)
          </p>
        ) : (
          <p className="font-medium text-emerald-800">
            {ui.scannableGood} ({contrastRatio.toFixed(1)}:1)
          </p>
        )}
        {payloadResult.valid && (
          <span dir="ltr" className="font-mono text-slate-600">
            {byteLen} {ui.bytesUnit}
          </span>
        )}
      </div>

      {payloadResult.valid && (
        <details className="mt-3 rounded-lg border border-slate-200/80 bg-white/70 px-3 py-2 text-xs text-slate-700">
          <summary className="cursor-pointer font-semibold text-slate-800">
            {ui.encodedPreviewLabel}
          </summary>
          <pre
            dir="ltr"
            className="mt-2 max-h-24 overflow-auto whitespace-pre-wrap break-all font-mono text-[11px] text-slate-700"
          >
            {payloadResult.value}
          </pre>
        </details>
      )}
    </section>
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Step Progress Indicator */}
      <nav aria-label={wz.stepNavAria} className="mb-6">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {wz.steps.map((label, index) => {
            const num = (index + 1) as WizardStep;
            const isCurrent = step === num;
            const isDone = step > num;
            const canJump = num <= step || (num > 2 ? payloadResult.valid : true);
            return (
              <li key={label}>
                <button
                  type="button"
                  disabled={!canJump}
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => canJump && setStep(num)}
                  className={`flex min-h-11 w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-start text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'border-brand-700 bg-brand-700 text-white shadow-sm'
                      : isDone
                        ? 'border-emerald-300 bg-emerald-50/90 text-emerald-900 hover:bg-emerald-100'
                        : 'border-slate-200 bg-white/70 text-slate-600'
                  } disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      isCurrent
                        ? 'bg-white text-brand-800'
                        : isDone
                          ? 'bg-emerald-700 text-white'
                          : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {isDone ? '✓' : num}
                  </span>
                  <span className="truncate">{label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* STEP 1 — ONLY PHOTO SELECT (Optional) */}
      {step === 1 && (
        <section className="ahadex-panel-glass mx-auto max-w-2xl rounded-2xl border p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-slate-900">{ui.step1Heading}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{ui.step1Sub}</p>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
            className="sr-only"
            aria-label={ui.photoChooseBtn}
          />

          {!photo ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragOver(false);
                loadPhotoFile(e.dataTransfer.files[0]);
              }}
              className={`mt-6 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors ${
                isDragOver
                  ? 'border-brand-600 bg-brand-50/75'
                  : 'border-slate-300 bg-white/70 hover:border-brand-400'
              }`}
            >
              <svg
                className="h-10 w-10 text-brand-700"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="16" rx="2.5" />
                <circle cx="8.5" cy="9.5" r="1.5" />
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 15-5-5-9 9" />
              </svg>
              <p className="mt-3 text-base font-semibold text-slate-900">{ui.photoDropTitle}</p>
              <p className="mt-1 text-xs text-slate-600">{ui.photoDropHint}</p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
              >
                {ui.photoChooseBtn}
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100/80 p-3 text-center">
                <img
                  src={photo.dataUrl}
                  alt={photo.fileName}
                  className="mx-auto max-h-64 w-auto rounded-lg object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-emerald-950">
                    {photo.fileName}
                  </p>
                  <p dir="ltr" className="text-xs text-emerald-800">
                    {photo.width} × {photo.height} px
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-9 items-center rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-50"
                  >
                    {ui.photoChooseBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhoto(null)}
                    className="inline-flex min-h-9 items-center rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                  >
                    {ui.photoRemoveBtn}
                  </button>
                </div>
              </div>
            </div>
          )}

          {photoError && (
            <p role="alert" className="mt-3 text-xs font-medium text-red-700">
              {photoError}
            </p>
          )}

          <p className="mt-5 text-xs text-slate-600">{wz.step1Note}</p>

          <div className="mt-6 flex justify-end border-t border-slate-200/80 pt-5">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="ahadex-btn inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
              {photo ? wz.nextToPayloadBtn : wz.skipPhotoBtn} →
            </button>
          </div>
        </section>
      )}

      {/* STEP 2 — LIVE PREVIEW (LEFT/TOP) + PAYLOAD SELECTOR & FIELDS (RIGHT/BOTTOM, NO DOWNLOADS) */}
      {step === 2 && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start">
          {renderLivePreviewCard(false)}

          <div data-testid="qr-editor-pane" className="min-w-0 space-y-5">
            <section className="ahadex-panel-glass rounded-2xl border p-5 sm:p-6">
              <h2 className="font-display text-base font-bold text-slate-900">{ui.step2Heading}</h2>
              <p className="mt-1 text-xs text-slate-600">{ui.step2Sub}</p>

              <div
                className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3"
                role="group"
                aria-label={ui.step2Heading}
              >
                {PAYLOAD_ORDER.map((type) => {
                  const selected = activeType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveType(type)}
                      className={`inline-flex min-h-11 items-center justify-center rounded-xl border px-3 py-2 text-center text-xs font-semibold transition-colors ${
                        selected
                          ? 'border-brand-700 bg-brand-700 text-white shadow-xs'
                          : 'border-slate-300/90 bg-white/80 text-slate-800 hover:border-brand-400 hover:bg-white'
                      }`}
                    >
                      {ui.payloadLabels[type]}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="ahadex-panel-glass rounded-2xl border p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-slate-900">
                  {ui.step3Heading}: {ui.payloadLabels[activeType]}
                </h2>
                <button
                  type="button"
                  onClick={handleResetActiveFields}
                  className="min-h-8 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {ui.resetFields}
                </button>
              </div>

              <div className="mt-4">
                <PayloadFields
                  activeType={activeType}
                  state={payloadState}
                  labels={ui.fields}
                  onChange={handlePayloadChange}
                />
              </div>

              {activeErrorMessage && (
                <p role="alert" className="mt-3 text-xs font-medium text-amber-800">
                  {activeErrorMessage}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  ← {wz.backBtn}
                </button>
                <button
                  type="button"
                  disabled={!payloadResult.valid}
                  onClick={() => setStep(3)}
                  className="ahadex-btn inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {wz.nextToStyleBtn} →
                </button>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* STEP 3 — DRAGGABLE LIVE PREVIEW (LEFT/TOP) + POSITION BADGE & STYLE CONTROLS (RIGHT/BOTTOM, NO DOWNLOADS) */}
      {step === 3 && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start">
          {renderLivePreviewCard(true)}

          <div data-testid="qr-editor-pane" className="min-w-0 space-y-5">
            {photo ? (
              <section className="ahadex-panel-glass rounded-2xl border p-5 sm:p-6">
                <h2 className="font-display text-base font-bold text-slate-900">
                  {ui.badgeControlsHeading}
                </h2>
                <p className="mt-1 text-xs text-slate-600">{ui.positionLabel}</p>

                <div
                  className="mt-3 grid grid-cols-3 gap-1.5"
                  role="group"
                  aria-label={ui.positionLabel}
                >
                  {PRESET_ORDER.map((preset) => {
                    const coords = BADGE_PRESET_COORDS[preset];
                    const selected = activePreset === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setPlacement((prev) => ({ ...prev, x: coords.x, y: coords.y }))
                        }
                        className={`min-h-10 rounded-lg border px-2 py-1.5 text-xs font-semibold transition-colors ${
                          selected
                            ? 'border-brand-700 bg-brand-700 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {ui.presets[preset]}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="qr-badge-size"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {ui.sizeLabel}: {Math.round(placement.sizeRatio * 100)}%
                    </label>
                    <input
                      id="qr-badge-size"
                      type="range"
                      min={16}
                      max={52}
                      value={Math.round(placement.sizeRatio * 100)}
                      onChange={(e) =>
                        setPlacement((prev) => ({
                          ...prev,
                          sizeRatio: Number(e.target.value) / 100,
                        }))
                      }
                      className="mt-1 w-full accent-brand-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="qr-badge-margin"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {ui.marginLabel}: {Math.round(placement.edgePaddingRatio * 100)}%
                    </label>
                    <input
                      id="qr-badge-margin"
                      type="range"
                      min={0}
                      max={12}
                      value={Math.round(placement.edgePaddingRatio * 100)}
                      onChange={(e) =>
                        setPlacement((prev) => ({
                          ...prev,
                          edgePaddingRatio: Number(e.target.value) / 100,
                        }))
                      }
                      className="mt-1 w-full accent-brand-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="qr-badge-radius"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {ui.radiusLabel}: {placement.cornerRadius}px
                    </label>
                    <input
                      id="qr-badge-radius"
                      type="range"
                      min={0}
                      max={28}
                      value={placement.cornerRadius}
                      onChange={(e) =>
                        setPlacement((prev) => ({ ...prev, cornerRadius: Number(e.target.value) }))
                      }
                      className="mt-1 w-full accent-brand-700"
                    />
                  </div>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="qr-card-style"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {ui.cardStyleLabel}
                    </label>
                    <select
                      id="qr-card-style"
                      value={placement.cardStyle}
                      onChange={(e) =>
                        setPlacement((prev) => ({
                          ...prev,
                          cardStyle: e.target.value as BadgeCardStyle,
                        }))
                      }
                      className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-slate-900"
                    >
                      <option value="solid-white">{ui.cardStyles['solid-white']}</option>
                      <option value="soft-glass">{ui.cardStyles['soft-glass']}</option>
                      <option value="minimal">{ui.cardStyles.minimal}</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="qr-badge-caption"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {ui.captionLabel}
                    </label>
                    <input
                      id="qr-badge-caption"
                      type="text"
                      maxLength={28}
                      value={placement.caption}
                      onChange={(e) =>
                        setPlacement((prev) => ({ ...prev, caption: e.target.value }))
                      }
                      placeholder={ui.captionPlaceholder}
                      className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-slate-900"
                    />
                  </div>
                </div>
              </section>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-white/75 px-4 py-3 text-xs text-slate-700">
                {wz.noPhotoStyleNote}
              </div>
            )}

            <section className="ahadex-panel-glass rounded-2xl border p-5 sm:p-6">
              <h2 className="font-display text-base font-bold text-slate-900">{ui.step4Heading}</h2>

              <div className="mt-4 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {COLOR_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() =>
                        setStyle((prev) => ({
                          ...prev,
                          foreground: preset.fg,
                          background: preset.bg,
                        }))
                      }
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-3.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: preset.fg }}
                      />
                      {preset.label}
                    </button>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="qr-fg-color"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {ui.fgLabel}
                    </label>
                    <div className="mt-1 flex items-center gap-2">
                      <input
                        id="qr-fg-color"
                        type="color"
                        value={style.foreground}
                        onChange={(e) =>
                          setStyle((prev) => ({ ...prev, foreground: e.target.value }))
                        }
                        className="h-9 w-12 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
                      />
                      <span dir="ltr" className="font-mono text-xs text-slate-700">
                        {style.foreground}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="qr-bg-color"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {ui.bgLabel}
                    </label>
                    <div className="mt-1 flex items-center gap-2">
                      <input
                        id="qr-bg-color"
                        type="color"
                        value={style.background}
                        onChange={(e) =>
                          setStyle((prev) => ({ ...prev, background: e.target.value }))
                        }
                        className="h-9 w-12 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
                      />
                      <span dir="ltr" className="font-mono text-xs text-slate-700">
                        {style.background}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="qr-quiet-zone"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {ui.quietZoneLabel}: {style.margin}
                    </label>
                    <input
                      id="qr-quiet-zone"
                      type="range"
                      min={1}
                      max={6}
                      value={style.margin}
                      onChange={(e) =>
                        setStyle((prev) => ({ ...prev, margin: Number(e.target.value) }))
                      }
                      className="mt-1 w-full accent-brand-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="qr-ec-level"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {ui.ecLabel}
                    </label>
                    <select
                      id="qr-ec-level"
                      value={style.errorCorrection}
                      onChange={(e) =>
                        setStyle((prev) => ({
                          ...prev,
                          errorCorrection: e.target.value as QrErrorCorrection,
                        }))
                      }
                      className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-slate-900"
                    >
                      <option value="L">L (7%)</option>
                      <option value="M">M (15%)</option>
                      <option value="Q">Q (25%)</option>
                      <option value="H">H (30%)</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="qr-export-size"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {ui.exportSizeLabel}
                    </label>
                    <select
                      id="qr-export-size"
                      value={style.exportSize}
                      onChange={(e) =>
                        setStyle((prev) => ({ ...prev, exportSize: Number(e.target.value) }))
                      }
                      className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-slate-900"
                    >
                      <option value={512}>512 px</option>
                      <option value={1024}>1024 px</option>
                      <option value={1536}>1536 px</option>
                      <option value={2048}>2048 px</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  ← {wz.backBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="ahadex-btn inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
                >
                  {wz.nextToDownloadBtn} →
                </button>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* STEP 4 — FINAL REVIEW & DOWNLOAD ONLY */}
      {step === 4 && (
        <section className="ahadex-panel-glass mx-auto max-w-4xl rounded-2xl border p-6 sm:p-8">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-slate-900">{wz.step4Title}</h2>
            <p className="mt-1 text-sm text-slate-600">{wz.step4Sub}</p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-center">
            <div className="flex min-h-64 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100/80 p-4">
              {visiblePreviewUrl && (
                <img
                  src={visiblePreviewUrl}
                  alt={
                    photo
                      ? `${ui.previewBadgeMode} — ${ui.payloadLabels[activeType]}`
                      : `${ui.previewStandaloneMode} — ${ui.payloadLabels[activeType]}`
                  }
                  className="max-h-80 w-auto rounded-xl object-contain shadow-md"
                />
              )}
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md border border-brand-200 bg-brand-50 px-2.5 py-1 font-semibold text-brand-800">
                  {photo ? ui.previewBadgeMode : ui.previewStandaloneMode}
                </span>
                <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700">
                  {ui.payloadLabels[activeType]}
                </span>
              </div>

              {lowContrast ? (
                <p role="alert" className="text-xs font-medium text-amber-800">
                  {ui.contrastWarning} ({contrastRatio.toFixed(1)}:1)
                </p>
              ) : (
                <p className="text-xs font-medium text-emerald-800">
                  {ui.scannableGood} ({contrastRatio.toFixed(1)}:1) · {byteLen} {ui.bytesUnit}
                </p>
              )}

              <div>
                <p className="mb-2 text-xs font-semibold text-slate-700">{ui.downloadHeading}</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    disabled={!payloadResult.valid || downloading !== null}
                    onClick={() => void handleDownload('png')}
                    className="ahadex-btn inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800 disabled:opacity-50"
                  >
                    {ui.downloadPng}
                  </button>
                  <button
                    type="button"
                    disabled={!payloadResult.valid || downloading !== null}
                    onClick={() => void handleDownload('jpg')}
                    className="ahadex-btn inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50"
                  >
                    {ui.downloadJpg}
                  </button>
                  <button
                    type="button"
                    disabled={!payloadResult.valid || downloading !== null}
                    onClick={() => void handleDownload('webp')}
                    className="ahadex-btn inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50"
                  >
                    {ui.downloadWebp}
                  </button>
                  <button
                    type="button"
                    disabled={!payloadResult.valid || downloading !== null}
                    onClick={() => void handleDownload('svg')}
                    className="ahadex-btn inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50"
                  >
                    {ui.downloadSvg}
                  </button>
                </div>
                <button
                  type="button"
                  disabled={!payloadResult.valid}
                  onClick={() => void handleCopyImage()}
                  className="mt-2.5 inline-flex min-h-10 w-full items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-50"
                >
                  {copied ? ui.copiedLabel : ui.copyImageBtn}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                ← {wz.backBtn}
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                {wz.editPayloadBtn}
              </button>
            </div>
            <button
              type="button"
              onClick={handleStartOver}
              className="inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50"
            >
              {wz.startOverBtn}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
