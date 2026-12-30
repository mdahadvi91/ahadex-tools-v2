import { describe, expect, it } from 'vitest';
import {
  computeReadingProgress,
  countGuideWords,
  countTextWords,
  estimateGuideReadingMinutes,
  formatGuideReadMeta,
  formatStepIndex,
  parseGuideReturnAnchor,
  shouldShowBridgeAfterStep,
} from './tool-guide';

describe('tool-guide helpers', () => {
  it('countTextWords handles English, Bengali, Arabic, and empty text', () => {
    expect(countTextWords('')).toBe(0);
    expect(countTextWords('   ')).toBe(0);
    expect(countTextWords('Upload a photo right here')).toBe(5);
    expect(countTextWords('ছবি আপলোড করুন এবং ব্লার করুন')).toBe(6);
    expect(countTextWords('ارفع الصورة واخفِ الوجه بسهولة')).toBe(5);
  });

  it('countGuideWords sums intro, step fields, and callouts', () => {
    const words = countGuideWords({
      intro: 'Start here quickly',
      steps: [
        {
          title: 'Add photo',
          caption: 'Main workspace preview',
          summary: 'Select an image from your device.',
          proTip: 'Use high resolution.',
          callouts: [{ pointerLabel: 'Upload', explanation: 'Choose JPG or PNG file' }],
        },
      ],
    });
    expect(words).toBe(23);
  });

  it('estimateGuideReadingMinutes enforces sensible minimum and rounds up', () => {
    expect(estimateGuideReadingMinutes(0)).toBe(2);
    expect(estimateGuideReadingMinutes(150)).toBe(2);
    expect(estimateGuideReadingMinutes(380)).toBe(2);
    expect(estimateGuideReadingMinutes(400)).toBe(3);
    expect(estimateGuideReadingMinutes(950)).toBe(5);
  });

  it('computeReadingProgress clamps cleanly between 0 and 1', () => {
    expect(computeReadingProgress(0, 1000, 2000, 800)).toBe(0);
    expect(computeReadingProgress(5000, 1000, 2000, 800)).toBe(1);
    const mid = computeReadingProgress(1600, 1000, 2000, 800);
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThan(1);
  });

  it('shouldShowBridgeAfterStep paces bridges after every 2nd non-final step', () => {
    expect(shouldShowBridgeAfterStep(0, 2)).toBe(false);
    expect(shouldShowBridgeAfterStep(1, 2)).toBe(false);

    expect(shouldShowBridgeAfterStep(0, 4)).toBe(false);
    expect(shouldShowBridgeAfterStep(1, 4)).toBe(true);
    expect(shouldShowBridgeAfterStep(2, 4)).toBe(false);
    expect(shouldShowBridgeAfterStep(3, 4)).toBe(false);

    expect(shouldShowBridgeAfterStep(1, 5)).toBe(true);
    expect(shouldShowBridgeAfterStep(3, 5)).toBe(true);
    expect(shouldShowBridgeAfterStep(4, 5)).toBe(false);
  });

  it('formatStepIndex zero-pads cleanly', () => {
    expect(formatStepIndex(1)).toBe('01');
    expect(formatStepIndex(10)).toBe('10');
  });

  it('formatGuideReadMeta localizes labels across EN, BN, and AR', () => {
    expect(formatGuideReadMeta('en', 4, 5)).toEqual({
      readLabel: '4 min read',
      stepsLabel: '5 steps',
    });
    expect(formatGuideReadMeta('bn', 4, 5)).toEqual({
      readLabel: '4 মিনিট পড়া',
      stepsLabel: '5টি ধাপ',
    });
    expect(formatGuideReadMeta('ar', 4, 5)).toEqual({
      readLabel: '4 دقائق قراءة',
      stepsLabel: '5 خطوات',
    });
  });

  it('parseGuideReturnAnchor rejects mismatched slugs and invalid shapes', () => {
    expect(parseGuideReturnAnchor(null, 'blur-photo')).toBeNull();
    expect(
      parseGuideReturnAnchor(
        { slug: 'merge-pdf', anchorId: 'step-2', label: 'Step 2' },
        'blur-photo',
      ),
    ).toBeNull();
    expect(
      parseGuideReturnAnchor(
        { slug: 'blur-photo', anchorId: 'blur-photo-step-2', label: 'Step 02', stepNumber: 2 },
        'blur-photo',
      ),
    ).toEqual({
      slug: 'blur-photo',
      anchorId: 'blur-photo-step-2',
      label: 'Step 02',
      stepNumber: 2,
    });
  });
});
