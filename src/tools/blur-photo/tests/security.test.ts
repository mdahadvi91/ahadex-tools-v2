/**
 * Security & malformed binary resilience tests for Privacy Photo Blur & Redact.
 */

import { describe, expect, it } from 'vitest';
import { validateImageMagicBytes } from '../engine';
import { BlurPhotoError, MAX_IMAGE_BYTES } from '../types';

describe('blur-photo security guards', () => {
  it('rejects empty buffers, HTML/SVG disguises, and oversized images above 25 MB', () => {
    expect(() => validateImageMagicBytes(new Uint8Array(0))).toThrow(BlurPhotoError);

    const svg = new TextEncoder().encode('<svg onload="alert(1)"></svg>');
    expect(() => validateImageMagicBytes(svg)).toThrow(/Unsupported file header/i);

    const huge = new Uint8Array(MAX_IMAGE_BYTES + 1);
    huge[0] = 0xff;
    huge[1] = 0xd8;
    huge[2] = 0xff;
    expect(() => validateImageMagicBytes(huge)).toThrow(/25 MB/);
  });

  it('accepts valid JPEG, PNG, and WebP magic headers', () => {
    expect(() => validateImageMagicBytes(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).not.toThrow();
    expect(() =>
      validateImageMagicBytes(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
    ).not.toThrow();
    expect(() =>
      validateImageMagicBytes(
        new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]),
      ),
    ).not.toThrow();
  });
});
