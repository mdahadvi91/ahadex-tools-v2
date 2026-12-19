/**
 * Fixed, GPU-lightweight real natural landscape backdrop that transitions every 60 seconds.
 *
 * Performance architecture:
 * - Zero image bytes fetched before initial paint/load: first render uses an instant CSS gradient
 *   with zero <img> elements so LCP, Speed Index, and mobile bandwidth stay unaffected.
 * - After window load + browser idle (and skipped automatically on Save-Data / 2G connections),
 *   the active WebP landscape is decoded off-thread and crossfaded in cleanly.
 * - Upcoming scenes preload lazily shortly before the 60-second rotation tick.
 */

import { useEffect, useState } from 'react';
import {
  advanceNatureScene,
  NATURE_ROTATION_INTERVAL_MS,
  NATURE_SCENES,
  nextSceneIndex,
  useNatureSceneIndex,
} from './nature-scenes';

interface NetworkInformationLike {
  readonly saveData?: boolean;
  readonly effectiveType?: string;
}

export function shouldDeferOrSkipBackdropPhoto(nav?: {
  connection?: NetworkInformationLike;
}): boolean {
  const conn = nav?.connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g';
}

export default function AmbientNatureBackdrop() {
  const activeIndex = useNatureSceneIndex();
  const [photosAllowed, setPhotosAllowed] = useState(false);
  const [readyIndices, setReadyIndices] = useState<Record<number, boolean>>({});

  // Wait until page load completes and browser is idle before allowing backdrop WebP fetches.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const nav = navigator as Navigator & { connection?: NetworkInformationLike };
    if (shouldDeferOrSkipBackdropPhoto(nav)) return;

    let cancelled = false;
    let idleHandle: number | null = null;
    let timeoutHandle: number | null = null;

    const scheduleEnable = () => {
      if (cancelled) return;
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === 'function') {
        idleHandle = win.requestIdleCallback(
          () => {
            if (!cancelled) setPhotosAllowed(true);
          },
          { timeout: 2200 },
        );
      } else {
        timeoutHandle = window.setTimeout(() => {
          if (!cancelled) setPhotosAllowed(true);
        }, 1200);
      }
    };

    const handleLoad = () => {
      scheduleEnable();
    };

    if (document.readyState === 'complete') {
      scheduleEnable();
    } else {
      window.addEventListener('load', handleLoad, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', handleLoad);
      const win = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleHandle !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
      }
    };
  }, []);

  // Rotate scene every 60 seconds.
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      advanceNatureScene();
    }, NATURE_ROTATION_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  // Decode the currently active scene asynchronously after idle, then preload next scene near rotation.
  useEffect(() => {
    if (!photosAllowed) return;
    let cancelled = false;

    const loadScene = (index: number) => {
      const scene = NATURE_SCENES[index];
      if (!scene) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = scene.src;
      const markReady = () => {
        if (!cancelled) {
          setReadyIndices((prev) => (prev[index] ? prev : { ...prev, [index]: true }));
        }
      };
      if (typeof img.decode === 'function') {
        img.decode().then(markReady, () => {
          if (img.complete && img.naturalWidth > 0) markReady();
        });
      } else {
        img.onload = markReady;
      }
    };

    loadScene(activeIndex);

    const upcomingIndex = nextSceneIndex(activeIndex, NATURE_SCENES.length);
    const preloadTimer = window.setTimeout(
      () => {
        loadScene(upcomingIndex);
      },
      Math.max(5_000, NATURE_ROTATION_INTERVAL_MS - 6_000),
    );

    return () => {
      cancelled = true;
      window.clearTimeout(preloadTimer);
    };
  }, [activeIndex, photosAllowed]);

  const activeScene = NATURE_SCENES[activeIndex] ?? NATURE_SCENES[0];

  return (
    <div
      aria-hidden="true"
      data-testid="ambient-nature-backdrop"
      data-scene-id={activeScene.id}
      data-photos-allowed={photosAllowed ? 'true' : 'false'}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={{ backgroundImage: activeScene.fallbackGradient }}
    >
      {photosAllowed &&
        NATURE_SCENES.map((scene, index) => {
          const isReady = Boolean(readyIndices[index]);
          const isActive = index === activeIndex && isReady;
          if (!isReady) return null;

          return (
            <img
              key={scene.id}
              src={scene.src}
              alt=""
              decoding="async"
              fetchPriority="low"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1200ms] ease-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            />
          );
        })}

      {/* Light atmospheric veil keeps vivid scenery clearly visible while ensuring sharp dark-ink legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/24 via-sky-50/16 to-white/28" />
    </div>
  );
}
