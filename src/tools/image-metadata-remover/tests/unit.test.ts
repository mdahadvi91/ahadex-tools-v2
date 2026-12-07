/**
 * Comprehensive unit tests for magic bytes, TIFF/EXIF/GPS parsing,
 * Progressive JPEG (SOF2 + multi-SOS + FF 00 byte stuffing),
 * PNG IEEE CRC-32 validation, WebP RIFF/VP8X/Alpha/Animation preservation,
 * ICC preservation vs removal, and Orientation preserve vs Auto-bake.
 */

import { describe, expect, it } from 'vitest';
import { inspectImageMetadata, stripImageMetadata } from '../engine';
import { buildCleanFileName, formatBytes, MetadataEngineError } from '../types';
import {
  buildProgressiveJpegWithByteStuffing,
  buildTestJpeg,
  buildTestPng,
  buildTestWebp,
} from './fixtures';

describe('image-metadata-remover binary inspection and stripping engine', () => {
  it('inspects JPEG EXIF camera tags, GPS DMS coordinates, XMP, ICC profile, and COM comments accurately', () => {
    const jpeg = buildTestJpeg({ withGps: true, withXmp: true, withIcc: true, withComment: true });
    const report = inspectImageMetadata(jpeg, 'holiday-photo.jpg');

    expect(report.format).toBe('jpeg');
    expect(report.mime).toBe('image/jpeg');
    expect(report.width).toBe(64);
    expect(report.height).toBe(48);
    expect(report.hasGps).toBe(true);
    expect(report.hasExif).toBe(true);
    expect(report.hasXmp).toBe(true);
    expect(report.hasIccProfile).toBe(true);
    expect(report.hasComments).toBe(true);
    expect(report.hasThumbnail).toBe(true);
    expect(report.riskLevel).toBe('high-gps');
    expect(report.gps?.latitude).toBeCloseTo(23.8103, 3);
    expect(report.gps?.longitude).toBeCloseTo(90.4125, 3);
    expect(report.tags.some((t) => t.key === 'Camera Make' && t.value === 'AHADEX Cam')).toBe(true);
    expect(report.tags.some((t) => t.key === 'Camera Model' && t.value === 'Model X100')).toBe(
      true,
    );
    expect(
      report.tags.some((t) => t.key === 'JPEG Comment (COM)' && t.value === 'Secret camera note'),
    ).toBe(true);
  });

  it('handles Progressive JPEG (SOF2), multi-SOS scans, and FF 00 entropy byte stuffing without corruption', async () => {
    const { bytes, scanPayloadFromFirstSos } = buildProgressiveJpegWithByteStuffing();
    const before = inspectImageMetadata(bytes, 'progressive.jpg');

    expect(before.width).toBe(120);
    expect(before.height).toBe(90);
    expect(before.hasGps).toBe(true);
    expect(before.hasComments).toBe(true);

    const cleaned = await stripImageMetadata(bytes, 'progressive.jpg', {
      preserveColorProfile: false,
      autoBakeOrientation: false,
    });

    expect(cleaned.afterReport.width).toBe(120);
    expect(cleaned.afterReport.height).toBe(90);
    expect(cleaned.afterReport.tags.length).toBe(0);

    // Find first SOS (FF DA) in cleaned output and assert bit-for-bit preservation of both progressive scans + FF 00 stuffed bytes
    let firstSosIdx = -1;
    for (let i = 0; i < cleaned.bytes.length - 1; i++) {
      if (cleaned.bytes[i] === 0xff && cleaned.bytes[i + 1] === 0xda) {
        firstSosIdx = i;
        break;
      }
    }
    expect(firstSosIdx).toBeGreaterThan(2);
    expect(cleaned.bytes.subarray(firstSosIdx)).toEqual(scanPayloadFromFirstSos);
  });

  it('losslessly strips JPEG metadata while toggling ICC color profile preservation vs removal', async () => {
    const jpeg = buildTestJpeg({ withGps: true, withXmp: true, withIcc: true, withComment: true });

    const keepIccResult = await stripImageMetadata(jpeg, 'photo.jpg', {
      preserveColorProfile: true,
      autoBakeOrientation: false,
    });
    expect(keepIccResult.afterReport.hasGps).toBe(false);
    expect(keepIccResult.afterReport.hasExif).toBe(false);
    expect(keepIccResult.afterReport.hasXmp).toBe(false);
    expect(keepIccResult.afterReport.hasComments).toBe(false);
    expect(keepIccResult.afterReport.hasIccProfile).toBe(true);
    expect(keepIccResult.afterReport.tags.map((t) => t.key)).toEqual(['ICC Color Profile']);
    expect(keepIccResult.preservedColorProfile).toBe(true);
    expect(keepIccResult.afterReport.riskLevel).toBe('low-color-only');

    const stripAllResult = await stripImageMetadata(jpeg, 'photo.jpg', {
      preserveColorProfile: false,
      autoBakeOrientation: false,
    });
    expect(stripAllResult.afterReport.tags.length).toBe(0);
    expect(stripAllResult.afterReport.hasIccProfile).toBe(false);
    expect(stripAllResult.afterReport.riskLevel).toBe('clean');
    expect(stripAllResult.afterReport.width).toBe(64);
    expect(stripAllResult.afterReport.height).toBe(48);
    expect(stripAllResult.outputName).toBe('photo-clean.jpg');
  });

  it('validates PNG chunk CRC-32 checksums, rejects tampered PNG CRCs, and strips eXIf/tEXt/tIME cleanly', async () => {
    const png = buildTestPng({ withExif: true, withIcc: true });
    const before = inspectImageMetadata(png, 'scan.png');

    expect(before.format).toBe('png');
    expect(before.width).toBe(16);
    expect(before.height).toBe(12);
    expect(before.hasExif).toBe(true);
    expect(before.hasGps).toBe(true);
    expect(before.hasIccProfile).toBe(true);
    expect(before.tags.some((t) => t.key === 'tEXt: Author' && t.value === 'Jane Doe')).toBe(true);

    // Corrupt 1 byte inside PNG IHDR CRC and expect CORRUPT_HEADER error
    const tampered = new Uint8Array(png);
    tampered[28] ^= 0xff;
    expect(() => inspectImageMetadata(tampered, 'corrupt.png')).toThrow(MetadataEngineError);

    const keepIcc = await stripImageMetadata(png, 'scan.png', {
      preserveColorProfile: true,
      autoBakeOrientation: false,
    });
    expect(keepIcc.afterReport.hasExif).toBe(false);
    expect(keepIcc.afterReport.hasIccProfile).toBe(true);
    expect(keepIcc.afterReport.tags.map((t) => t.key)).toEqual(['PNG Color Profile (iCCP)']);

    const cleaned = await stripImageMetadata(png, 'scan.png', {
      preserveColorProfile: false,
      autoBakeOrientation: false,
    });
    expect(cleaned.afterReport.tags.length).toBe(0);
    expect(cleaned.afterReport.hasExif).toBe(false);
    expect(cleaned.afterReport.hasGps).toBe(false);
    expect(cleaned.afterReport.width).toBe(16);
    expect(cleaned.afterReport.height).toBe(12);
    expect(cleaned.outputName).toBe('scan-clean.png');
  });

  it('strips WebP EXIF/XMP chunks, recalculates exact RIFF container size, and preserves Alpha ALPH and Animated ANIM/ANMF chunks + VP8X flags', async () => {
    const alphaWebp = buildTestWebp({ withAlpha: true, animated: false });
    const cleanedAlpha = await stripImageMetadata(alphaWebp, 'alpha.webp', {
      preserveColorProfile: true,
      autoBakeOrientation: false,
    });
    const dvAlpha = new DataView(cleanedAlpha.bytes.buffer, cleanedAlpha.bytes.byteOffset);
    expect(dvAlpha.getUint32(4, true)).toBe(cleanedAlpha.bytes.length - 8);
    const alphaFlags = cleanedAlpha.bytes[20];
    expect((alphaFlags & 0x10) === 0x10).toBe(true); // Alpha kept
    expect((alphaFlags & 0x20) === 0x20).toBe(true); // ICC kept
    expect((alphaFlags & 0x08) === 0).toBe(true); // EXIF cleared
    expect((alphaFlags & 0x04) === 0).toBe(true); // XMP cleared
    expect(new TextDecoder().decode(cleanedAlpha.bytes)).toContain('ALPH');

    const animWebp = buildTestWebp({ withAlpha: true, animated: true });
    const cleanedAnim = await stripImageMetadata(animWebp, 'anim.webp', {
      preserveColorProfile: false,
      autoBakeOrientation: false,
    });
    const dvAnim = new DataView(cleanedAnim.bytes.buffer, cleanedAnim.bytes.byteOffset);
    expect(dvAnim.getUint32(4, true)).toBe(cleanedAnim.bytes.length - 8);
    const animFlags = cleanedAnim.bytes[20];
    expect((animFlags & 0x02) === 0x02).toBe(true); // Animation flag kept
    expect((animFlags & 0x10) === 0x10).toBe(true); // Alpha flag kept
    expect((animFlags & 0x20) === 0).toBe(true); // ICC cleared
    expect((animFlags & 0x08) === 0).toBe(true); // EXIF cleared
    expect((animFlags & 0x04) === 0).toBe(true); // XMP cleared
    const animStr = new TextDecoder().decode(cleanedAnim.bytes);
    expect(animStr).toContain('ANIM');
    expect(animStr).toContain('ANMF');
    expect(cleanedAnim.afterReport.tags.length).toBe(0);
  });

  it('distinguishes lossless raw scan preservation (autoBakeOrientation=false) from Canvas orientation baking (autoBakeOrientation=true)', async () => {
    const rotatedJpeg = buildTestJpeg({ orientation: 6, withGps: true });
    let bakedOrientation = 0;

    // 1. autoBakeOrientation = false: lossless strip keeps raw 64x48 orientation without invoking baker
    const noBakeRes = await stripImageMetadata(
      rotatedJpeg,
      'portrait.jpeg',
      { preserveColorProfile: false, autoBakeOrientation: false },
      async () => {
        throw new Error('Baker must not run when autoBakeOrientation is false');
      },
    );
    expect(noBakeRes.orientationBaked).toBe(false);
    expect(noBakeRes.afterReport.width).toBe(64);
    expect(noBakeRes.afterReport.height).toBe(48);

    // 2. autoBakeOrientation = true: invokes Canvas orientation baker
    const bakedRes = await stripImageMetadata(
      rotatedJpeg,
      'portrait.jpeg',
      { preserveColorProfile: false, autoBakeOrientation: true },
      async (_input, _mime, orientation) => {
        bakedOrientation = orientation;
        return buildTestJpeg({
          withGps: false,
          withXmp: false,
          withIcc: false,
          withComment: false,
        });
      },
    );

    expect(bakedOrientation).toBe(6);
    expect(bakedRes.orientationBaked).toBe(true);
    expect(bakedRes.afterReport.hasGps).toBe(false);
    expect(formatBytes(1536)).toBe('1.5 KB');
    expect(buildCleanFileName('../../secret/img.jpeg', 'jpeg')).toBe('img-clean.jpg');
  });
});
