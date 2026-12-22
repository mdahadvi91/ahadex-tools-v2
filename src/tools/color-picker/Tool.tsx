/**
 * 3-Step Interactive Hex Color Picker & WCAG 2.2 Contrast Checker Wizard:
 * - Step 1: Responsive split workspace (Desktop: Live Preview + Zoomable Photo Eyedropper LEFT, Editor RIGHT;
 *           Mobile: Live Preview + Zoomable Photo Eyedropper TOP, Editor BOTTOM)
 * - Step 2: WCAG 2.2 Live Contrast Preview LEFT/TOP + Color Harmonies & 9-Step Scale RIGHT/BOTTOM
 * - Step 3: Export & Download ONLY (CSS Variables, Tailwind v4 @theme, JSON, SVG Card, PNG Card)
 */

import { useCallback, useMemo, useState, useSyncExternalStore } from 'react';
import { useLocale } from '../../i18n/context';
import {
  buildCssVariables,
  buildPaletteBundle,
  buildPaletteJson,
  buildPaletteSvg,
  buildTailwindTheme,
  evaluateContrast,
  getAccessibleTextColor,
  hexToRgb,
  hslToRgb,
  normalizeHex,
  renderPalettePngBlob,
  rgbToHex,
  triggerDownload,
} from './engine';
import PhotoEyedropper from './PhotoEyedropper';
import { COLOR_PICKER_TRANSLATIONS } from './translations';
import type { HarmonyKind, PickedImageInfo } from './types';

type WizardStep = 1 | 2 | 3;
type ExportTab = 'css' | 'tailwind' | 'json';

type EyeDropperInstance = {
  open: () => Promise<{ sRGBHex: string }>;
};
type EyeDropperCtor = new () => EyeDropperInstance;

const DEFAULT_HEX = '#1D4ED8';

const QUICK_SWATCHES = [
  '#1D4ED8',
  '#0F766E',
  '#DC2626',
  '#7C3AED',
  '#D97706',
  '#059669',
  '#0F172A',
  '#DB2777',
] as const;

const HARMONY_ORDER: readonly HarmonyKind[] = [
  'complementary',
  'analogous',
  'triadic',
  'splitComplementary',
  'tetradic',
];

const SCALE_LABELS = ['50', '100', '200', '300', '400', '500', '600', '700', '800'] as const;

export default function Tool() {
  const { locale } = useLocale();
  const t = COLOR_PICKER_TRANSLATIONS[locale];
  const ui = t.ui;
  const wz = t.wizard;

  const [step, setStep] = useState<WizardStep>(1);
  const [activeHex, setActiveHex] = useState<string>(DEFAULT_HEX);
  const [hexDraft, setHexDraft] = useState<string>(DEFAULT_HEX);
  const [hexError, setHexError] = useState<boolean>(false);

  const [photo, setPhoto] = useState<PickedImageInfo | null>(null);

  const [contrastBg, setContrastBg] = useState<string>('#FFFFFF');
  const [contrastFgOverride, setContrastFgOverride] = useState<string | null>(null);
  const [exportTab, setExportTab] = useState<ExportTab>('css');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isExportingPng, setIsExportingPng] = useState(false);

  const bundle = useMemo(() => buildPaletteBundle(activeHex), [activeHex]);
  const contrastFg = contrastFgOverride ?? activeHex;
  const contrast = useMemo(
    () => evaluateContrast(contrastFg, contrastBg),
    [contrastFg, contrastBg],
  );
  const bannerText = useMemo(() => getAccessibleTextColor(activeHex), [activeHex]);

  const cssCode = useMemo(() => buildCssVariables(bundle), [bundle]);
  const tailwindCode = useMemo(() => buildTailwindTheme(bundle), [bundle]);
  const jsonCode = useMemo(() => buildPaletteJson(bundle), [bundle]);
  const svgCard = useMemo(() => buildPaletteSvg(bundle), [bundle]);
  const svgPreviewSrc = useMemo(
    () => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgCard)}`,
    [svgCard],
  );

  const activeCode =
    exportTab === 'css' ? cssCode : exportTab === 'tailwind' ? tailwindCode : jsonCode;

  const supportsEyeDropper = useSyncExternalStore(
    () => () => {},
    () => typeof (window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper === 'function',
    () => false,
  );

  const applyHex = useCallback((next: string) => {
    const normalized = normalizeHex(next);
    if (!normalized) return;
    setActiveHex(normalized);
    setHexDraft(normalized);
    setHexError(false);
  }, []);

  const flashCopied = (key: string) => {
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1500);
  };

  const handleCopyText = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      flashCopied(key);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleHexInput = (raw: string) => {
    setHexDraft(raw);
    const normalized = normalizeHex(raw);
    if (normalized) {
      setActiveHex(normalized);
      setHexError(false);
    } else {
      setHexError(true);
    }
  };

  const handleRgbChange = (channel: 'r' | 'g' | 'b', val: number) => {
    const next = { ...bundle.rgb, [channel]: Math.max(0, Math.min(255, val)) };
    applyHex(rgbToHex(next));
  };

  const handleHslChange = (channel: 'h' | 's' | 'l', val: number) => {
    const next = { ...bundle.hsl, [channel]: val };
    applyHex(rgbToHex(hslToRgb(next)));
  };

  const handleEyeDropper = async () => {
    const Ctor = (window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper;
    if (!Ctor) return;
    try {
      const result = await new Ctor().open();
      if (result?.sRGBHex) applyHex(result.sRGBHex);
    } catch {
      // User dismissed picker.
    }
  };

  const handleSwapContrast = () => {
    const prevFg = contrastFg;
    const prevBg = contrastBg;
    setContrastFgOverride(prevBg);
    setContrastBg(prevFg);
  };

  const handleDownloadPng = async () => {
    setIsExportingPng(true);
    try {
      const blob = await renderPalettePngBlob(bundle);
      triggerDownload(blob, `ahadex-palette-${activeHex.slice(1).toLowerCase()}.png`);
    } finally {
      setIsExportingPng(false);
    }
  };

  const handleDownloadSvg = () => {
    const blob = new Blob([svgCard], { type: 'image/svg+xml;charset=utf-8' });
    triggerDownload(blob, `ahadex-palette-${activeHex.slice(1).toLowerCase()}.svg`);
  };

  const handleDownloadCss = () => {
    const blob = new Blob([`${cssCode}\n\n${tailwindCode}\n`], {
      type: 'text/css;charset=utf-8',
    });
    triggerDownload(blob, `ahadex-palette-${activeHex.slice(1).toLowerCase()}.css`);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonCode], { type: 'application/json;charset=utf-8' });
    triggerDownload(blob, `ahadex-palette-${activeHex.slice(1).toLowerCase()}.json`);
  };

  const handleStartOver = () => {
    applyHex(DEFAULT_HEX);
    setPhoto(null);
    setContrastBg('#FFFFFF');
    setContrastFgOverride(null);
    setStep(1);
  };

  const rgbText = `rgb(${bundle.rgb.r}, ${bundle.rgb.g}, ${bundle.rgb.b})`;
  const hslText = `hsl(${bundle.hsl.h}, ${bundle.hsl.s}%, ${bundle.hsl.l}%)`;
  const hsvText = `hsv(${bundle.hsv.h}, ${bundle.hsv.s}%, ${bundle.hsv.v}%)`;
  const cmykText = `cmyk(${bundle.cmyk.c}%, ${bundle.cmyk.m}%, ${bundle.cmyk.y}%, ${bundle.cmyk.k}%)`;

  const currentRgb = hexToRgb(activeHex) ?? bundle.rgb;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* 3-Step Wizard Progress Bar */}
      <nav aria-label={wz.stepNavAria} className="mb-6">
        <ol className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {wz.steps.map((label, idx) => {
            const num = (idx + 1) as WizardStep;
            const isCurrent = step === num;
            const isDone = step > num;
            return (
              <li key={label}>
                <button
                  type="button"
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => setStep(num)}
                  className={`flex min-h-11 w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-start text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'border-brand-700 bg-brand-700 text-white shadow-sm'
                      : isDone
                        ? 'border-emerald-300 bg-emerald-50/90 text-emerald-900 hover:bg-emerald-100'
                        : 'border-slate-200 bg-white/75 text-slate-700 hover:bg-white'
                  }`}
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

      {/* STEP 1 — LIVE PREVIEW + ZOOMABLE PHOTO EYEDROPPER (LEFT/TOP) & CONTROLS (RIGHT/BOTTOM) */}
      {step === 1 && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-start">
          {/* Live Preview & Photo Eyedropper Pane (Desktop LEFT sticky / Mobile TOP) */}
          <section
            data-testid="cp-preview-pane"
            className="ahadex-panel-glass min-w-0 rounded-2xl border p-5 sm:p-6 lg:sticky lg:top-20"
          >
            {/* Live Swatch Hero Banner */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/10 p-5 shadow-inner transition-colors"
              style={{ backgroundColor: activeHex, color: bannerText }}
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide opacity-85">
                  {ui.activeColorLabel}
                </p>
                <p dir="ltr" className="mt-0.5 font-mono text-3xl font-extrabold">
                  {activeHex}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="cp-native-picker" className="sr-only">
                  {ui.activeColorLabel}
                </label>
                <input
                  id="cp-native-picker"
                  type="color"
                  value={activeHex}
                  onChange={(e) => applyHex(e.target.value)}
                  className="h-11 w-14 cursor-pointer rounded-lg border-2 border-white/80 bg-white p-0.5 shadow"
                />
                {supportsEyeDropper && (
                  <button
                    type="button"
                    onClick={() => void handleEyeDropper()}
                    className="min-h-11 rounded-xl border border-white/50 bg-black/20 px-3 text-xs font-semibold backdrop-blur hover:bg-black/30"
                  >
                    {ui.eyedropperBtn}
                  </button>
                )}
              </div>
            </div>

            <PhotoEyedropper
              photo={photo}
              labels={{
                photoHeading: ui.photoHeading,
                photoSub: ui.photoSub,
                photoChooseBtn: ui.photoChooseBtn,
                photoRemoveBtn: ui.photoRemoveBtn,
                photoDropTitle: ui.photoDropTitle,
                photoClickHint: ui.photoClickHint,
                zoomLabel: ui.zoomLabel,
                zoomInAria: ui.zoomInAria,
                zoomOutAria: ui.zoomOutAria,
                zoomResetLabel: ui.zoomResetLabel,
                loupeLabel: ui.loupeLabel,
                hoverHint: ui.hoverHint,
                dominantHeading: ui.dominantHeading,
                photoErrorType: ui.photoErrorType,
                photoErrorSize: ui.photoErrorSize,
              }}
              onPhotoChange={setPhoto}
              onPickHex={applyHex}
            />
          </section>

          {/* Editing Controls Panel (Desktop RIGHT / Mobile BOTTOM) */}
          <section
            data-testid="cp-editor-pane"
            className="ahadex-panel-glass min-w-0 rounded-2xl border p-5 sm:p-6"
          >
            <h2 className="font-display text-lg font-bold text-slate-900">{ui.step1Heading}</h2>
            <p className="mt-1 text-xs text-slate-600">{ui.step1Sub}</p>

            {/* HEX Input + Copy */}
            <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div>
                <label
                  htmlFor="cp-hex-input"
                  className="block text-xs font-semibold text-slate-700"
                >
                  {ui.hexLabel}
                </label>
                <input
                  id="cp-hex-input"
                  type="text"
                  dir="ltr"
                  value={hexDraft}
                  onChange={(e) => handleHexInput(e.target.value)}
                  placeholder="#1D4ED8"
                  className="mt-1 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 font-mono text-sm font-semibold text-slate-900 uppercase"
                />
                {hexError && (
                  <p role="alert" className="mt-1 text-xs font-medium text-rose-700">
                    {ui.hexInvalid}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => void handleCopyText(activeHex, 'hex')}
                className="min-h-10 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                {copiedKey === 'hex' ? ui.copiedLabel : `${ui.copyBtn} HEX`}
              </button>
            </div>

            {/* Quick Swatches */}
            <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
              <span className="me-1 text-[11px] font-semibold text-slate-600">
                {ui.quickSwatchesLabel}:
              </span>
              {QUICK_SWATCHES.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  aria-label={`Select ${swatch}`}
                  onClick={() => applyHex(swatch)}
                  className={`h-7 w-7 rounded-lg border transition-transform hover:scale-110 ${
                    activeHex === swatch
                      ? 'border-slate-900 ring-2 ring-brand-500 ring-offset-1'
                      : 'border-slate-300'
                  }`}
                  style={{ backgroundColor: swatch }}
                />
              ))}
            </div>

            {/* RGB & HSL Sliders */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-white/75 p-3.5">
                <p className="text-xs font-bold text-slate-800">{ui.rgbHeading}</p>
                {(['r', 'g', 'b'] as const).map((ch) => (
                  <div key={ch} className="mt-2 flex items-center gap-2 text-xs">
                    <span className="w-4 font-mono font-bold uppercase text-slate-600">{ch}</span>
                    <input
                      type="range"
                      min={0}
                      max={255}
                      aria-label={`RGB ${ch.toUpperCase()}`}
                      value={currentRgb[ch]}
                      onChange={(e) => handleRgbChange(ch, Number(e.target.value))}
                      className="w-full accent-brand-700"
                    />
                    <span dir="ltr" className="w-8 text-end font-mono text-slate-700">
                      {currentRgb[ch]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/75 p-3.5">
                <p className="text-xs font-bold text-slate-800">{ui.hslHeading}</p>
                {(
                  [
                    { key: 'h', max: 360, unit: '°' },
                    { key: 's', max: 100, unit: '%' },
                    { key: 'l', max: 100, unit: '%' },
                  ] as const
                ).map(({ key, max, unit }) => (
                  <div key={key} className="mt-2 flex items-center gap-2 text-xs">
                    <span className="w-4 font-mono font-bold uppercase text-slate-600">{key}</span>
                    <input
                      type="range"
                      min={0}
                      max={max}
                      aria-label={`HSL ${key.toUpperCase()}`}
                      value={bundle.hsl[key]}
                      onChange={(e) => handleHslChange(key, Number(e.target.value))}
                      className="w-full accent-brand-700"
                    />
                    <span dir="ltr" className="w-10 text-end font-mono text-slate-700">
                      {bundle.hsl[key]}
                      {unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Copyable Multi-Format Values */}
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                { key: 'rgb', label: 'RGB', value: rgbText },
                { key: 'hsl', label: 'HSL', value: hslText },
                { key: 'hsv', label: ui.hsvHeading, value: hsvText },
                { key: 'cmyk', label: ui.cmykHeading, value: cmykText },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => void handleCopyText(item.value, item.key)}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white/85 px-3 py-2 text-start transition-colors hover:border-brand-300 hover:bg-white"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-slate-500">{item.label}</p>
                    <p
                      dir="ltr"
                      className="break-words font-mono text-[11px] font-semibold text-slate-900"
                    >
                      {item.value}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                    {copiedKey === item.key ? ui.copiedLabel : ui.copyBtn}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-6 flex justify-end border-t border-slate-200/80 pt-5">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="ahadex-btn inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
              >
                {wz.nextToPaletteBtn} →
              </button>
            </div>
          </section>
        </div>
      )}

      {/* STEP 2 — WCAG 2.2 LIVE CONTRAST PREVIEW (LEFT/TOP) & HARMONIES/SCALE (RIGHT/BOTTOM) */}
      {step === 2 && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start">
          {/* WCAG 2.2 Contrast Live Preview (Desktop LEFT sticky / Mobile TOP) */}
          <section
            data-testid="cp-wcag-preview-pane"
            className="ahadex-panel-glass min-w-0 rounded-2xl border p-5 sm:p-6 lg:sticky lg:top-20"
          >
            <h2 className="font-display text-base font-bold text-slate-900">{ui.wcagHeading}</h2>
            <p className="mt-1 text-xs text-slate-600">{ui.wcagSub}</p>

            <div
              className="mt-4 rounded-xl border border-slate-200 p-4"
              style={{ backgroundColor: contrastBg, color: contrastFg }}
            >
              <p className="font-display text-lg font-bold">{ui.sampleHeadline}</p>
              <p className="mt-1 text-sm leading-relaxed">{ui.sampleBody}</p>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-white/85 px-4 py-3">
              <span className="text-xs font-semibold text-slate-700">{ui.ratioLabel}</span>
              <span dir="ltr" className="font-mono text-xl font-extrabold text-slate-900">
                {contrast.ratio.toFixed(2)}:1
              </span>
            </div>

            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs">
              {[
                { label: ui.aaNormalLabel, pass: contrast.aaNormal },
                { label: ui.aaLargeLabel, pass: contrast.aaLarge },
                { label: ui.aaaNormalLabel, pass: contrast.aaaNormal },
                { label: ui.aaaLargeLabel, pass: contrast.aaaLarge },
              ].map((item) => (
                <li
                  key={item.label}
                  className={`flex items-center justify-between rounded-lg border px-2.5 py-2 font-semibold ${
                    item.pass
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-rose-200 bg-rose-50 text-rose-900'
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  <span className="ms-1 shrink-0">{item.pass ? ui.passLabel : ui.failLabel}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cp-fg-color" className="block text-xs font-semibold text-slate-700">
                  {ui.fgLabel}
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    id="cp-fg-color"
                    type="color"
                    value={contrastFg}
                    onChange={(e) => setContrastFgOverride(e.target.value.toUpperCase())}
                    className="h-9 w-12 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
                  />
                  <span dir="ltr" className="font-mono text-xs font-semibold text-slate-800">
                    {contrastFg}
                  </span>
                </div>
              </div>
              <div>
                <label htmlFor="cp-bg-color" className="block text-xs font-semibold text-slate-700">
                  {ui.bgLabel}
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    id="cp-bg-color"
                    type="color"
                    value={contrastBg}
                    onChange={(e) => setContrastBg(e.target.value.toUpperCase())}
                    className="h-9 w-12 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
                  />
                  <span dir="ltr" className="font-mono text-xs font-semibold text-slate-800">
                    {contrastBg}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSwapContrast}
              className="mt-3 min-h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              ⇄ {ui.swapBtn}
            </button>
          </section>

          {/* Harmonies & 9-Step Scale Controls (Desktop RIGHT / Mobile BOTTOM) */}
          <section
            data-testid="cp-harmonies-editor-pane"
            className="ahadex-panel-glass min-w-0 rounded-2xl border p-5 sm:p-6"
          >
            <h2 className="font-display text-lg font-bold text-slate-900">{ui.step2Heading}</h2>
            <p className="mt-1 text-xs text-slate-600">{ui.step2Sub}</p>

            <div className="mt-4 space-y-3.5">
              {HARMONY_ORDER.map((kind) => (
                <div key={kind}>
                  <p className="text-xs font-semibold text-slate-700">{ui.harmonyLabels[kind]}</p>
                  <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {bundle.harmonies[kind].map((hex, i) => (
                      <button
                        key={`${kind}-${i}-${hex}`}
                        type="button"
                        onClick={() => applyHex(hex)}
                        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs transition-transform hover:-translate-y-0.5"
                      >
                        <div className="h-10 w-full" style={{ backgroundColor: hex }} />
                        <span
                          dir="ltr"
                          className="block py-1 font-mono text-[11px] font-semibold text-slate-800"
                        >
                          {hex}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h3 className="font-display text-sm font-bold text-slate-900">{ui.scaleHeading}</h3>
              <p className="mt-0.5 text-xs text-slate-600">{ui.scaleHint}</p>
              <div className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-9">
                {bundle.scale.map((hex, idx) => {
                  const fg = getAccessibleTextColor(hex);
                  return (
                    <button
                      key={`${idx}-${hex}`}
                      type="button"
                      onClick={() => applyHex(hex)}
                      style={{ backgroundColor: hex, color: fg }}
                      className="flex h-16 flex-col items-center justify-center rounded-lg border border-black/10 p-1 transition-transform hover:scale-105"
                    >
                      <span className="text-[10px] font-bold opacity-85">{SCALE_LABELS[idx]}</span>
                      <span dir="ltr" className="mt-0.5 font-mono text-[9px] font-semibold">
                        {hex}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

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
                onClick={() => setStep(3)}
                className="ahadex-btn inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
              >
                {wz.nextToExportBtn} →
              </button>
            </div>
          </section>
        </div>
      )}

      {/* STEP 3 — EXPORT & DOWNLOAD ONLY */}
      {step === 3 && (
        <section className="ahadex-panel-glass mx-auto max-w-4xl rounded-2xl border p-6 sm:p-8">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-slate-900">{ui.step3Heading}</h2>
            <p className="mt-1 text-sm text-slate-600">{ui.step3Sub}</p>
          </div>

          <figure className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
            <img
              src={svgPreviewSrc}
              alt={`${ui.previewLabel} — ${activeHex}`}
              className="block h-auto w-full"
            />
          </figure>

          <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
            <div>
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={ui.step3Heading}>
                {(
                  [
                    { id: 'css', label: ui.exportTabCss },
                    { id: 'tailwind', label: ui.exportTabTailwind },
                    { id: 'json', label: ui.exportTabJson },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={exportTab === tab.id}
                    onClick={() => setExportTab(tab.id)}
                    className={`min-h-9 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                      exportTab === tab.id
                        ? 'border-brand-700 bg-brand-700 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <pre
                dir="ltr"
                className="mt-2 max-h-56 overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100"
              >
                {activeCode}
              </pre>
              <button
                type="button"
                onClick={() => void handleCopyText(activeCode, `code-${exportTab}`)}
                className="mt-2.5 inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-900 hover:bg-slate-50"
              >
                {copiedKey === `code-${exportTab}` ? ui.copiedLabel : ui.copyCodeBtn}
              </button>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
                {ui.downloadHeading}
              </p>
              <button
                type="button"
                disabled={isExportingPng}
                onClick={() => void handleDownloadPng()}
                className="ahadex-btn inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-50"
              >
                {ui.downloadPng}
              </button>
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="ahadex-btn inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                {ui.downloadSvg}
              </button>
              <button
                type="button"
                onClick={handleDownloadCss}
                className="ahadex-btn inline-flex min-h-10 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                {ui.downloadCss}
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="ahadex-btn inline-flex min-h-10 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                {ui.downloadJson}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              ← {wz.backBtn}
            </button>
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
