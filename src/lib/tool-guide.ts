/**
 * Pure helper utilities for AHADEX Tools' unified Tool + Guide experience.
 * Decoupled from React/DOM state so reading time, CTA pacing, progress math,
 * and bidirectional Tool <-> Guide anchor memory stay deterministic and unit-tested.
 */

export interface GuideWordSource {
  readonly intro: string;
  readonly steps: readonly {
    readonly title: string;
    readonly caption: string;
    readonly summary: string;
    readonly proTip: string;
    readonly callouts: readonly {
      readonly pointerLabel: string;
      readonly explanation: string;
    }[];
  }[];
}

export interface GuideReturnAnchor {
  readonly slug: string;
  readonly anchorId: string;
  readonly label: string;
  readonly stepNumber?: number;
}

export const GUIDE_RETURN_EVENT = 'ahadex:guide-return-change';
const STORAGE_KEY_PREFIX = 'ahadex:guide-return:';

/**
 * Counts human-readable words across multilingual text (English, Bengali, Arabic).
 */
export function countTextWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

/**
 * Counts words across a tool's structured visual guide copy.
 */
export function countGuideWords(guide: GuideWordSource): number {
  let total = countTextWords(guide.intro);
  for (const step of guide.steps) {
    total += countTextWords(step.title);
    total += countTextWords(step.caption);
    total += countTextWords(step.summary);
    total += countTextWords(step.proTip);
    for (const c of step.callouts) {
      total += countTextWords(c.pointerLabel);
      total += countTextWords(c.explanation);
    }
  }
  return total;
}

/**
 * Estimates realistic reading time in minutes (minimum 2 min for full visual guides,
 * 190 wpm covers bilingual technical walkthroughs + screenshot inspection).
 */
export function estimateGuideReadingMinutes(wordCount: number): number {
  if (!Number.isFinite(wordCount) || wordCount <= 0) return 2;
  return Math.max(2, Math.ceil(wordCount / 190));
}

/**
 * Clamps normalized scroll progress inside the guide article to [0, 1].
 */
export function computeReadingProgress(
  scrollY: number,
  articleTop: number,
  articleHeight: number,
  viewportHeight: number,
): number {
  const scrollable = Math.max(1, articleHeight - viewportHeight * 0.55);
  const raw = (scrollY - articleTop + viewportHeight * 0.25) / scrollable;
  if (!Number.isFinite(raw)) return 0;
  if (raw <= 0) return 0;
  if (raw >= 1) return 1;
  return raw;
}

/**
 * Rhythm rule for placing full inline "Use Tool Now" bridge cards inside a step guide.
 * Shows after every 2nd step (when more steps follow) and avoids cluttering single-step lists.
 */
export function shouldShowBridgeAfterStep(stepIndex: number, totalSteps: number): boolean {
  if (totalSteps < 3) return false;
  const stepNumber = stepIndex + 1;
  return stepNumber % 2 === 0 && stepNumber < totalSteps;
}

/**
 * Formats a localized step index label (e.g., "01", "02").
 */
export function formatStepIndex(stepNumber: number): string {
  return String(Math.max(1, Math.trunc(stepNumber))).padStart(2, '0');
}

/**
 * Formats reading time across EN, BN, and AR cleanly without external deps.
 */
export function formatGuideReadMeta(
  locale: 'en' | 'bn' | 'ar',
  minutes: number,
  stepCount: number,
): { readLabel: string; stepsLabel: string } {
  const safeMins = Math.max(1, Math.round(minutes));
  const safeSteps = Math.max(0, Math.round(stepCount));
  if (locale === 'bn') {
    return {
      readLabel: `${safeMins} মিনিট পড়া`,
      stepsLabel: `${safeSteps}টি ধাপ`,
    };
  }
  if (locale === 'ar') {
    return {
      readLabel: `${safeMins} دقائق قراءة`,
      stepsLabel: `${safeSteps} خطوات`,
    };
  }
  return {
    readLabel: `${safeMins} min read`,
    stepsLabel: `${safeSteps} steps`,
  };
}

function getStorageKey(slug: string): string {
  return `${STORAGE_KEY_PREFIX}${slug}`;
}

/**
 * Validates an untrusted parsed return anchor object.
 */
export function parseGuideReturnAnchor(
  raw: unknown,
  expectedSlug: string,
): GuideReturnAnchor | null {
  if (!raw || typeof raw !== 'object') return null;
  const record = raw as Record<string, unknown>;
  if (record.slug !== expectedSlug) return null;
  if (typeof record.anchorId !== 'string' || !record.anchorId.trim()) return null;
  if (typeof record.label !== 'string' || !record.label.trim()) return null;
  const stepNumber =
    typeof record.stepNumber === 'number' && Number.isFinite(record.stepNumber)
      ? Math.trunc(record.stepNumber)
      : undefined;
  return {
    slug: expectedSlug,
    anchorId: record.anchorId,
    label: record.label,
    ...(stepNumber !== undefined ? { stepNumber } : {}),
  };
}

/**
 * Persists the guide anchor a user jumped from so the tool workspace bar can
 * offer a one-tap "Return to Step X" button.
 */
export function saveGuideReturnAnchor(anchor: GuideReturnAnchor): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(getStorageKey(anchor.slug), JSON.stringify(anchor));
    window.dispatchEvent(new CustomEvent(GUIDE_RETURN_EVENT, { detail: anchor }));
  } catch {
    // Ignore restricted sessionStorage environments gracefully.
  }
}

/**
 * Reads the currently saved return anchor for a tool slug.
 */
export function readGuideReturnAnchor(slug: string): GuideReturnAnchor | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(getStorageKey(slug));
    if (!raw) return null;
    return parseGuideReturnAnchor(JSON.parse(raw), slug);
  } catch {
    return null;
  }
}

/**
 * Clears the saved return anchor after the user returns to their guide spot.
 */
export function clearGuideReturnAnchor(slug: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(getStorageKey(slug));
    window.dispatchEvent(new CustomEvent(GUIDE_RETURN_EVENT, { detail: { slug, cleared: true } }));
  } catch {
    // Ignore restricted sessionStorage environments gracefully.
  }
}

/**
 * Smoothly scrolls to the interactive tool workspace and triggers a brief subtle focus pulse.
 * Optionally saves the guide anchor the user jumped from for bidirectional flipping.
 */
export function jumpToToolWorkspace(
  slug: string,
  fromAnchor?: Omit<GuideReturnAnchor, 'slug'>,
): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') return false;

  if (fromAnchor) {
    saveGuideReturnAnchor({ slug, ...fromAnchor });
  }

  const target =
    document.querySelector<HTMLElement>('[data-testid="quick-guide-drawer"]') ??
    document.querySelector<HTMLElement>('main section[aria-label]') ??
    document.querySelector<HTMLElement>('main');

  if (!target) return false;

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 76);
  window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });

  const pulseHost = target.closest('section') ?? target;
  pulseHost.classList.remove('ahadex-workspace-pulse');
  // Force reflow so rapid repeat clicks replay the subtle cobalt focus ring.
  void pulseHost.offsetWidth;
  pulseHost.classList.add('ahadex-workspace-pulse');
  window.setTimeout(() => {
    pulseHost.classList.remove('ahadex-workspace-pulse');
  }, 1150);

  return true;
}

/**
 * Smoothly scrolls directly to an anchor inside the current tool guide page.
 */
export function jumpToGuideAnchor(anchorId: string, clearSlug?: string): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') return false;
  const el = document.getElementById(anchorId);
  if (!el) return false;

  if (clearSlug) {
    clearGuideReturnAnchor(clearSlug);
  }

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 88);
  window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
  return true;
}
