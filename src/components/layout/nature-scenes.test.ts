import { afterEach, describe, expect, it } from 'vitest';
import { shouldDeferOrSkipBackdropPhoto } from './AmbientNatureBackdrop';
import {
  advanceNatureScene,
  getNatureSceneServerSnapshot,
  getNatureSceneSnapshot,
  NATURE_ROTATION_INTERVAL_MS,
  NATURE_SCENES,
  nextSceneIndex,
  resetNatureScene,
} from './nature-scenes';

describe('nature-scenes backdrop schedule', () => {
  afterEach(() => {
    resetNatureScene();
  });

  it('uses a 60-second (1 minute) rotation interval and 4 local WebP scenes', () => {
    expect(NATURE_ROTATION_INTERVAL_MS).toBe(60_000);
    expect(NATURE_SCENES.length).toBe(4);
    for (const scene of NATURE_SCENES) {
      expect(scene.src).toBeTruthy();
      expect(scene.labels.en.length).toBeGreaterThan(3);
      expect(scene.labels.bn.length).toBeGreaterThan(3);
      expect(scene.labels.ar.length).toBeGreaterThan(3);
    }
  });

  it('wraps around cleanly on nextSceneIndex and advanceNatureScene', () => {
    expect(nextSceneIndex(0, 4)).toBe(1);
    expect(nextSceneIndex(3, 4)).toBe(0);
    expect(nextSceneIndex(0, 0)).toBe(0);

    expect(getNatureSceneServerSnapshot()).toBe(0);
    expect(getNatureSceneSnapshot()).toBe(0);

    expect(advanceNatureScene()).toBe(1);
    expect(advanceNatureScene()).toBe(2);
    expect(advanceNatureScene()).toBe(3);
    expect(advanceNatureScene()).toBe(0);
  });

  it('skips backdrop image downloads on Save-Data or slow 2G connections', () => {
    expect(shouldDeferOrSkipBackdropPhoto(undefined)).toBe(false);
    expect(shouldDeferOrSkipBackdropPhoto({ connection: { effectiveType: '4g' } })).toBe(false);
    expect(shouldDeferOrSkipBackdropPhoto({ connection: { saveData: true } })).toBe(true);
    expect(shouldDeferOrSkipBackdropPhoto({ connection: { effectiveType: '2g' } })).toBe(true);
    expect(shouldDeferOrSkipBackdropPhoto({ connection: { effectiveType: 'slow-2g' } })).toBe(true);
  });
});
