/**
 * Security tests for CV Maker. Verifies photo validation, item caps,
 * WinAnsi text sanitization, LocalStorage draft sanitization, and safe filenames.
 */

import { describe, expect, it } from 'vitest';
import { createCvFormFromPreset } from '../data/professions';
import { getTemplateById } from '../data/templates';
import {
  MAX_EDUCATION_ITEMS,
  MAX_EXPERIENCE_ITEMS,
  MAX_PHOTO_BYTES,
  MAX_SKILLS_COUNT,
  buildSafePdfFilename,
  generateCvPdf,
  sanitizePdfText,
  validateCvFormData,
  validateProfilePhotoFile,
} from '../engine';
import { parseCvDraft } from '../storage';

describe('cv-maker security & boundary enforcement', () => {
  it('rejects non-image, empty, and oversized photo uploads', () => {
    expect(validateProfilePhotoFile({ name: 'empty.jpg', size: 0, type: 'image/jpeg' }).valid).toBe(
      false,
    );
    expect(
      validateProfilePhotoFile({ name: 'huge.png', size: MAX_PHOTO_BYTES + 1, type: 'image/png' })
        .valid,
    ).toBe(false);
    expect(
      validateProfilePhotoFile({ name: 'payload.html', size: 512, type: 'text/html' }).valid,
    ).toBe(false);
    expect(
      validateProfilePhotoFile({ name: 'xss.svg', size: 512, type: 'image/svg+xml' }).valid,
    ).toBe(false);
    expect(
      validateProfilePhotoFile({ name: 'avatar.webp', size: 2048, type: 'image/webp' }).valid,
    ).toBe(true);
  });

  it('enforces caps on experience entries, education entries, and skills', () => {
    const base = createCvFormFromPreset('software-engineer');

    const tooManyExps = {
      ...base,
      experiences: Array.from({ length: MAX_EXPERIENCE_ITEMS + 1 }, (_, i) => ({
        ...base.experiences[0],
        id: `exp-${i}`,
      })),
    };
    expect(validateCvFormData(tooManyExps).valid).toBe(false);

    const tooManyEdus = {
      ...base,
      educations: Array.from({ length: MAX_EDUCATION_ITEMS + 1 }, (_, i) => ({
        ...base.educations[0],
        id: `edu-${i}`,
      })),
    };
    expect(validateCvFormData(tooManyEdus).valid).toBe(false);

    const tooManySkills = {
      ...base,
      skills: Array.from({ length: MAX_SKILLS_COUNT + 1 }, (_, i) => `Skill ${i}`),
    };
    expect(validateCvFormData(tooManySkills).valid).toBe(false);
  });

  it('strips untrusted svg/http photo URLs and invalid view/section values from LocalStorage drafts', () => {
    const maliciousDraft = JSON.stringify({
      version: 2,
      view: 'admin-override',
      activeSection: '<script>alert(1)</script>',
      hasCustomTemplateChoice: true,
      customFilename: 'cv.pdf',
      formData: {
        templateId: 'obsidian-rail',
        professionId: 'labour',
        personal: {
          fullName: 'Marcus Bennett',
          headline: 'Site Labourer',
          email: 'marcus@example.com',
          phone: '123456',
          location: 'Birmingham',
          website: '',
          photoDataUrl: 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=',
        },
        summary: 'Safe summary',
        experiences: [],
        educations: [],
        skills: ['Safety'],
        languages: ['English'],
        certifications: ['CSCS'],
      },
    });

    const parsed = parseCvDraft(maliciousDraft);
    expect(parsed).not.toBeNull();
    expect(parsed?.view).toBe('gallery');
    expect(parsed?.activeSection).toBe('personal');
    expect(parsed?.formData.personal.photoDataUrl).toBeNull();
  });

  it('sanitizes path traversal filenames and WinAnsi-incompatible characters cleanly', async () => {
    expect(buildSafePdfFilename('../../etc/passwd')).toBe('etc-passwd-cv.pdf');
    expect(sanitizePdfText('Test\u0000\u0007 — Bold 🏆 Resume')).toBe('Test - Bold Resume');

    const data = createCvFormFromPreset('sales-manager');
    data.personal.fullName = 'Elena 🚀 Vance\n<script>';
    data.summary = 'Lead sales executive — built €2M pipeline 🎯 across EMEA.';
    const result = await generateCvPdf({
      data,
      template: getTemplateById('obsidian-rail'),
    });
    expect(result.bytes.byteLength).toBeGreaterThan(500);
  });
});
