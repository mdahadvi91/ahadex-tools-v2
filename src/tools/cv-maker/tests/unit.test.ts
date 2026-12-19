import { describe, expect, it } from 'vitest';
import zlib from 'node:zlib';
import { PDFDocument } from 'pdf-lib';
import {
  BLANK_PROFESSION_PRESET,
  PROFESSION_PRESETS,
  createCvFormFromPreset,
  getProfessionPresetById,
} from '../data/professions';
import { CV_TEMPLATES, getTemplateById } from '../data/templates';
import {
  buildSafePdfFilename,
  cvHasNonWinAnsiText,
  extractInitials,
  generateCvPdf,
  sanitizeCustomPdfFilename,
  sanitizePdfText,
  validateCvFormData,
  validateProfilePhotoFile,
  wrapTextLines,
  wrapUnicodeTextLines,
} from '../engine';
import {
  CV_DRAFT_STORAGE_KEY,
  CV_RECENT_DRAFTS_STORAGE_KEY,
  MAX_RECENT_CV_DRAFTS,
  clearAllRecentCvDrafts,
  clearCvDraft,
  dataUrlToImageBytes,
  loadCvDraft,
  loadRecentCvDrafts,
  parseCvDraft,
  removeRecentCvDraft,
  saveCvDraft,
  serializeCvDraft,
  upsertRecentCvDraft,
} from '../storage';

function createMinimalPngBytes(): Uint8Array {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const makeChunk = (type: string, data: Buffer) => {
    const typeBuf = Buffer.from(type, 'ascii');
    const lenBuf = Buffer.alloc(4);
    lenBuf.writeUInt32BE(data.length, 0);
    const crcBuf = Buffer.alloc(4);
    const input = Buffer.concat([typeBuf, data]);
    let crc = 0xffffffff;
    for (const byte of input) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) {
        crc = (crc & 1) !== 0 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
      }
    }
    crcBuf.writeUInt32BE((crc ^ 0xffffffff) >>> 0, 0);
    return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(4, 0);
  ihdr.writeUInt32BE(4, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const raw = Buffer.alloc((1 + 4 * 4) * 4);
  return new Uint8Array(
    Buffer.concat([
      signature,
      makeChunk('IHDR', ihdr),
      makeChunk('IDAT', zlib.deflateSync(raw)),
      makeChunk('IEND', Buffer.alloc(0)),
    ]),
  );
}

describe('cv-maker templates and 21 profession presets', () => {
  it('provides 20 unique CV templates spanning all 10 layout archetypes', () => {
    expect(CV_TEMPLATES.length).toBe(20);
    const ids = new Set(CV_TEMPLATES.map((t) => t.id));
    const names = new Set(CV_TEMPLATES.map((t) => t.name));
    const layouts = new Set(CV_TEMPLATES.map((t) => t.layout));
    expect(ids.size).toBe(20);
    expect(names.size).toBe(20);
    expect(layouts.size).toBe(10);
  });

  it('provides all 21 named professions including Painter plus custom blank with full demo data and hobbies', () => {
    expect(PROFESSION_PRESETS.length).toBe(21);
    expect(BLANK_PROFESSION_PRESET.id).toBe('custom-blank');

    const requiredProfessionIds = [
      'labour',
      'electrician',
      'painter',
      'plumber',
      'welder',
      'carpenter',
      'driver',
      'security-guard',
      'cleaner',
      'technician',
      'mechanic',
      'photographer',
      'chef',
      'nurse',
      'teacher',
      'accountant',
      'sales-manager',
      'software-engineer',
      'designer',
      'project-manager',
      'general-worker',
    ];

    for (const id of requiredProfessionIds) {
      expect(PROFESSION_PRESETS.some((p) => p.id === id)).toBe(true);
    }

    const templateIds = new Set(CV_TEMPLATES.map((t) => t.id));
    for (const preset of PROFESSION_PRESETS) {
      expect(templateIds.has(preset.recommendedTemplateId)).toBe(true);
      expect(preset.recommendedTemplateIds.length).toBeGreaterThanOrEqual(2);
      for (const recId of preset.recommendedTemplateIds) {
        expect(templateIds.has(recId)).toBe(true);
      }
      expect(preset.demoName.trim().length).toBeGreaterThan(3);

      const form = createCvFormFromPreset(preset.id);
      expect(form.professionId).toBe(preset.id);
      expect(form.templateId).toBe(preset.recommendedTemplateId);
      expect(form.personal.fullName).toBe(preset.demoName);
      expect(form.summary.length).toBeGreaterThan(50);
      expect(form.experiences.length).toBeGreaterThanOrEqual(1);
      expect(form.educations.length).toBeGreaterThanOrEqual(1);
      expect(form.skills.length).toBeGreaterThanOrEqual(4);
      expect(form.hobbies.length).toBeGreaterThanOrEqual(2);
    }

    expect(getProfessionPresetById('product-designer').id).toBe('designer');
    expect(getProfessionPresetById('finance-manager').id).toBe('accountant');
    expect(getProfessionPresetById('registered-nurse').id).toBe('nurse');
  });

  it('provides complete Bengali (bn) and Arabic (ar) demo data across all 21 professions with zero empty gaps', () => {
    for (const lang of ['bn', 'ar'] as const) {
      const expectedScript = lang === 'bn' ? /[\u0980-\u09FF]/ : /[\u0600-\u06FF]/;
      for (const preset of PROFESSION_PRESETS) {
        const localized = getProfessionPresetById(preset.id, lang);
        expect(localized.title).toMatch(expectedScript);
        expect(localized.demoName).toMatch(expectedScript);
        expect(localized.headline).toMatch(expectedScript);
        expect(localized.summary.length).toBeGreaterThan(30);
        expect(localized.experiences.length).toBeGreaterThanOrEqual(1);
        expect(localized.educations.length).toBeGreaterThanOrEqual(1);
        expect(localized.skills.length).toBeGreaterThanOrEqual(4);
        expect(localized.hobbies.length).toBeGreaterThanOrEqual(2);

        const form = createCvFormFromPreset(preset.id, preset.recommendedTemplateId, lang);
        expect(form.cvLanguage).toBe(lang);
        expect(form.personal.fullName).toBe(localized.demoName);
        expect(validateCvFormData(form).valid).toBe(true);
        expect(cvHasNonWinAnsiText(form)).toBe(true);
      }
      const blankForm = createCvFormFromPreset('custom-blank', undefined, lang);
      expect(blankForm.cvLanguage).toBe(lang);
      expect(blankForm.personal.fullName).toMatch(expectedScript);
    }
  });
});

describe('cv-maker validation, localStorage draft persistence, and text helpers', () => {
  it('normalizes WinAnsi punctuation, initials, and safe filenames', () => {
    expect(sanitizePdfText('Senior Lead — Q4 🚀 Summary')).toBe('Senior Lead - Q4 Summary');
    expect(extractInitials('Maria Elena Vance')).toBe('MV');
    expect(extractInitials('Samir')).toBe('SA');
    expect(buildSafePdfFilename('Dr. Elena Rostova!')).toBe('dr-elena-rostova-cv.pdf');
    expect(buildSafePdfFilename('')).toBe('curriculum-vitae-cv.pdf');
  });

  it('wraps long text cleanly without infinite loops on unbroken tokens', () => {
    const lines = wrapTextLines(
      'Built https://very-long-portfolio-domain.example.com/engineering/architecture',
      120,
      (s) => s.length * 6,
    );
    expect(lines.length).toBeGreaterThan(2);
    expect(lines.every((line) => line.length * 6 <= 120)).toBe(true);
  });

  it('validates English, Bengali, and Arabic form data plus portrait photo files accurately', () => {
    const data = createCvFormFromPreset('software-engineer');
    expect(validateCvFormData(data).valid).toBe(true);
    expect(cvHasNonWinAnsiText(data)).toBe(false);

    const bnData = createCvFormFromPreset('electrician', 'obsidian-rail', 'bn');
    expect(validateCvFormData(bnData).valid).toBe(true);
    expect(cvHasNonWinAnsiText(bnData)).toBe(true);

    const arData = createCvFormFromPreset('electrician', 'obsidian-rail', 'ar');
    expect(validateCvFormData(arData).valid).toBe(true);
    expect(cvHasNonWinAnsiText(arData)).toBe(true);
    expect(extractInitials('أحمد العتيبي').length).toBeGreaterThanOrEqual(1);

    const wrappedBn = wrapUnicodeTextLines(
      'বাণিজ্যিক ও আবাসিক বৈদ্যুতিক ওয়্যারিং, থ্রি-ফেজ প্যানেল স্থাপন এবং রক্ষণাবেক্ষণ।',
      110,
      (s) => s.length * 7,
    );
    expect(wrappedBn.length).toBeGreaterThanOrEqual(2);

    expect(
      validateCvFormData({ ...data, personal: { ...data.personal, fullName: '  ' } }).valid,
    ).toBe(false);
    expect(
      validateProfilePhotoFile({ name: 'portrait.jpg', size: 4096, type: 'image/jpeg' }).valid,
    ).toBe(true);
    expect(
      validateProfilePhotoFile({ name: 'vector.svg', size: 1024, type: 'image/svg+xml' }).valid,
    ).toBe(false);
  });

  it('serializes, saves, loads, clears, and recovers LocalStorage CV drafts safely', () => {
    const store = new Map<string, string>();
    const mockStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
    };

    const formData = createCvFormFromPreset('painter', 'bento-sand', 'bn');
    formData.personal.fullName = 'Tariq Ahmed';
    formData.hobbies = ['Architectural Sketching', 'Furniture Restoration'];
    formData.personal.photoOffsetX = 999; // Should clamp to 50
    formData.personal.photoOffsetY = -999; // Should clamp to -50
    formData.personal.photoZoom = 8; // Should clamp to 2
    formData.personal.photoPlacement = 'custom';
    formData.personal.photoPageX = 120; // Should clamp to 86
    formData.personal.photoPageY = -10; // Should clamp to 2

    const ok = saveCvDraft(
      {
        view: 'export',
        templateConfirmed: true,
        activeSection: 'photo',
        pageSize: 'Letter',
        hasCustomTemplateChoice: true,
        customFilename: 'tariq-painter.pdf',
        formData,
      },
      mockStorage,
    );
    expect(ok).toBe(true);
    expect(store.has(CV_DRAFT_STORAGE_KEY)).toBe(true);

    const loaded = loadCvDraft(mockStorage);
    expect(loaded).not.toBeNull();
    expect(loaded?.view).toBe('export');
    expect(loaded?.templateConfirmed).toBe(true);
    expect(loaded?.activeSection).toBe('photo');
    expect(loaded?.pageSize).toBe('Letter');
    expect(loaded?.formData.professionId).toBe('painter');
    expect(loaded?.formData.cvLanguage).toBe('bn');
    expect(loaded?.formData.personal.fullName).toBe('Tariq Ahmed');
    expect(loaded?.formData.hobbies).toEqual(['Architectural Sketching', 'Furniture Restoration']);
    expect(loaded?.formData.personal.photoOffsetX).toBe(50);
    expect(loaded?.formData.personal.photoOffsetY).toBe(-50);
    expect(loaded?.formData.personal.photoZoom).toBe(2);
    expect(loaded?.formData.personal.photoPlacement).toBe('custom');
    expect(loaded?.formData.personal.photoPageX).toBe(86);
    expect(loaded?.formData.personal.photoPageY).toBe(2);
    expect(loaded?.customFilename).toBe('tariq-painter.pdf');

    expect(parseCvDraft('not valid json')).toBeNull();
    expect(parseCvDraft(JSON.stringify({ version: 1, formData: {} }))).toBeNull();
    expect(
      serializeCvDraft({
        view: 'gallery',
        templateConfirmed: false,
        activeSection: 'setup',
        pageSize: 'A4',
        hasCustomTemplateChoice: false,
        customFilename: '',
        formData,
      }),
    ).toContain('"version":2');

    const pngBase64 = Buffer.from(createMinimalPngBytes()).toString('base64');
    const recovered = dataUrlToImageBytes(`data:image/png;base64,${pngBase64}`);
    expect(recovered?.mime).toBe('image/png');
    expect(recovered?.bytes.byteLength).toBeGreaterThan(20);
    expect(dataUrlToImageBytes('demo:trades')).toBeNull();

    clearCvDraft(mockStorage);
    expect(loadCvDraft(mockStorage)).toBeNull();
  });

  it('stores up to 3 Recent Use drafts without overwriting prior CVs and migrates legacy v2 drafts', () => {
    const store = new Map<string, string>();
    const mockStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
    };

    const legacyForm = createCvFormFromPreset('electrician', 'obsidian-rail', 'en');
    legacyForm.personal.fullName = 'Legacy User';
    saveCvDraft(
      {
        view: 'editor',
        templateConfirmed: true,
        activeSection: 'summary',
        pageSize: 'A4',
        hasCustomTemplateChoice: true,
        customFilename: '',
        formData: legacyForm,
      },
      mockStorage,
    );

    const migrated = loadRecentCvDrafts(mockStorage);
    expect(migrated.length).toBe(1);
    expect(migrated[0]?.formData.personal.fullName).toBe('Legacy User');

    for (const [idx, name] of ['CV Two', 'CV Three', 'CV Four'].entries()) {
      const next = createCvFormFromPreset('painter', 'zurich-timeline', 'en');
      next.personal.fullName = name;
      const res = upsertRecentCvDraft(
        {
          id: `cv-test-${idx + 2}`,
          view: 'editor',
          templateConfirmed: true,
          activeSection: 'personal',
          pageSize: 'A4',
          hasCustomTemplateChoice: true,
          customFilename: '',
          formData: next,
        },
        mockStorage,
      );
      expect(res.ok).toBe(true);
    }

    const recent = loadRecentCvDrafts(mockStorage);
    expect(recent.length).toBe(MAX_RECENT_CV_DRAFTS);
    expect(store.has(CV_RECENT_DRAFTS_STORAGE_KEY)).toBe(true);
    expect(recent[0]?.formData.personal.fullName).toBe('CV Four');

    const afterRemove = removeRecentCvDraft('cv-test-3', mockStorage);
    expect(afterRemove.length).toBe(2);

    clearAllRecentCvDrafts(mockStorage);
    expect(loadRecentCvDrafts(mockStorage).length).toBe(0);
  });
});

describe('cv-maker PDF generation engine', () => {
  it('generates valid A4 PDF documents across diverse template layouts', async () => {
    const layoutSampleIds = [
      'obsidian-rail', // left-sidebar
      'alabaster-margin', // right-sidebar
      'cobalt-banner', // split-banner
      'zurich-timeline', // timeline
      'nordic-swiss', // minimal-swiss
      'monogram-noir', // monogram-corner
      'manhattan-ats', // classic-top
    ];

    const data = createCvFormFromPreset('painter');
    const pngPhoto = createMinimalPngBytes();

    for (const templateId of layoutSampleIds) {
      const template = getTemplateById(templateId);
      const result = await generateCvPdf({
        data,
        template,
        pageSize: 'A4',
        photoBytes: pngPhoto,
        photoMime: 'image/png',
      });

      expect(result.pageCount).toBeGreaterThanOrEqual(1);
      expect(result.outputSize).toBeGreaterThan(500);
      const loaded = await PDFDocument.load(result.bytes);
      expect(loaded.getPageCount()).toBe(result.pageCount);
      const { width, height } = loaded.getPage(0).getSize();
      expect(Math.round(width)).toBe(595);
      expect(Math.round(height)).toBe(842);
    }
  });

  it('supports US Letter (612x792 pt) and US Legal (612x1008 pt) page sizes accurately', async () => {
    const data = createCvFormFromPreset('electrician');
    const template = getTemplateById('cobalt-banner');

    const letterResult = await generateCvPdf({ data, template, pageSize: 'Letter' });
    const letterPdf = await PDFDocument.load(letterResult.bytes);
    expect(Math.round(letterPdf.getPage(0).getSize().width)).toBe(612);
    expect(Math.round(letterPdf.getPage(0).getSize().height)).toBe(792);

    const legalResult = await generateCvPdf({ data, template, pageSize: 'Legal' });
    const legalPdf = await PDFDocument.load(legalResult.bytes);
    expect(Math.round(legalPdf.getPage(0).getSize().width)).toBe(612);
    expect(Math.round(legalPdf.getPage(0).getSize().height)).toBe(1008);
  });

  it('automatically flows long histories onto multiple pages', async () => {
    const base = createCvFormFromPreset('software-engineer');
    const longData = {
      ...base,
      experiences: Array.from({ length: 8 }, (_, idx) => ({
        id: `exp-long-${idx}`,
        role: `Principal Systems Engineer ${idx + 1}`,
        company: `Enterprise Systems Group ${idx + 1}`,
        location: 'London, UK',
        startDate: 'Jan 2020',
        endDate: 'Dec 2023',
        highlights: [
          'Architected resilient distributed event pipelines handling millions of daily messages across global edge nodes.',
          'Led quarterly latency and cost reduction reviews resulting in 35% compute savings without service degradation.',
        ],
      })),
      educations: Array.from({ length: 4 }, (_, idx) => ({
        id: `edu-long-${idx}`,
        degree: `Master Certificate in Distributed Computing ${idx + 1}`,
        school: `Technical Institute ${idx + 1}`,
        location: 'Zurich, Switzerland',
        graduationYear: `${2016 + idx}`,
        details: 'Graduated with Distinction and published systems thesis.',
      })),
    };

    const result = await generateCvPdf({
      data: longData,
      template: getTemplateById('manhattan-ats'),
    });

    expect(result.pageCount).toBeGreaterThanOrEqual(2);
    const loaded = await PDFDocument.load(result.bytes);
    expect(loaded.getPageCount()).toBe(result.pageCount);
  });

  it('generates valid PDF documents without WinAnsi errors when given pure Bengali or Arabic CVs', async () => {
    const bnData = createCvFormFromPreset('electrician', 'monogram-noir', 'bn');
    const bnResult = await generateCvPdf({
      data: bnData,
      template: getTemplateById('monogram-noir'),
      pageSize: 'A4',
      cvLanguage: 'bn',
    });
    expect(bnResult.pageCount).toBeGreaterThanOrEqual(1);
    const bnPdf = await PDFDocument.load(bnResult.bytes);
    expect(Math.round(bnPdf.getPage(0).getSize().width)).toBe(595);

    const arData = createCvFormFromPreset('electrician', 'obsidian-rail', 'ar');
    const arResult = await generateCvPdf({
      data: arData,
      template: getTemplateById('obsidian-rail'),
      pageSize: 'Letter',
      cvLanguage: 'ar',
    });
    expect(arResult.pageCount).toBeGreaterThanOrEqual(1);
    const arPdf = await PDFDocument.load(arResult.bytes);
    expect(Math.round(arPdf.getPage(0).getSize().width)).toBe(612);
    expect(Math.round(arPdf.getPage(0).getSize().height)).toBe(792);
  });

  it('embeds user photos at custom coordinates on both photo-optional and photo-slot templates', async () => {
    const pngPhoto = createMinimalPngBytes();
    const atsData = createCvFormFromPreset('electrician', 'manhattan-ats', 'en');
    atsData.personal.photoPlacement = 'custom';
    atsData.personal.photoPageX = 72;
    atsData.personal.photoPageY = 8;

    const atsResult = await generateCvPdf({
      data: atsData,
      template: getTemplateById('manhattan-ats'),
      pageSize: 'A4',
      photoBytes: pngPhoto,
      photoMime: 'image/png',
    });
    expect(atsResult.pageCount).toBeGreaterThanOrEqual(1);
    expect(atsResult.outputSize).toBeGreaterThan(800);

    const slotData = createCvFormFromPreset('painter', 'zurich-timeline', 'en');
    slotData.personal.photoPlacement = 'custom';
    slotData.personal.photoPageX = 14;
    slotData.personal.photoPageY = 12;

    const slotResult = await generateCvPdf({
      data: slotData,
      template: getTemplateById('zurich-timeline'),
      pageSize: 'Letter',
      photoBytes: pngPhoto,
      photoMime: 'image/png',
    });
    expect(slotResult.pageCount).toBeGreaterThanOrEqual(1);
    const loaded = await PDFDocument.load(slotResult.bytes);
    expect(Math.round(loaded.getPage(0).getSize().width)).toBe(612);
  });

  it('sanitizes custom PDF filenames by stripping illegal path characters and falling back when blank', () => {
    expect(sanitizeCustomPdfFilename('  my/unsafe\\name:*?"<>|.pdf  ', 'Jane Doe')).toBe(
      'my-unsafe-name.pdf',
    );
    expect(sanitizeCustomPdfFilename('Senior Architect CV', 'Jane Doe')).toBe(
      'Senior Architect CV.pdf',
    );
    expect(sanitizeCustomPdfFilename('   ...   ', 'Jane Doe')).toBe('jane-doe-cv.pdf');
    expect(sanitizeCustomPdfFilename('///', 'Jane Doe')).toBe('jane-doe-cv.pdf');
  });
});
