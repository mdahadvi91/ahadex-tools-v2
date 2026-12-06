import test from 'node:test';
import assert from 'node:assert/strict';
import { createCvFormFromPreset } from '../../src/tools/cv-maker/data/professions';
import {
  CV_DRAFT_STORAGE_KEY,
  CV_RECENT_DRAFTS_STORAGE_KEY,
  MAX_RECENT_CV_DRAFTS,
  clearAllRecentCvDrafts,
  createCvDraftId,
  loadRecentCvDrafts,
  removeRecentCvDraft,
  saveCvDraft,
  upsertRecentCvDraft,
} from '../../src/tools/cv-maker/storage';

function createMemoryStorage(maxTotalChars = Number.POSITIVE_INFINITY) {
  const map = new Map<string, string>();
  return {
    map,
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      if (value.length > maxTotalChars) {
        throw new Error('QuotaExceededError');
      }
      map.set(key, value);
    },
    removeItem(key: string) {
      map.delete(key);
    },
  };
}

test('Recent Use store keeps up to 3 distinct drafts without overwriting prior work', () => {
  const storage = createMemoryStorage();

  const ids = [createCvDraftId(), createCvDraftId(), createCvDraftId(), createCvDraftId()];
  const names = ['Draft One', 'Draft Two', 'Draft Three', 'Draft Four'];

  ids.forEach((id, idx) => {
    const form = createCvFormFromPreset('electrician', 'obsidian-rail', 'en');
    form.personal.fullName = names[idx];
    const res = upsertRecentCvDraft(
      {
        id,
        view: 'editor',
        templateConfirmed: true,
        activeSection: 'personal',
        pageSize: 'A4',
        hasCustomTemplateChoice: true,
        customFilename: '',
        formData: form,
      },
      storage,
    );
    assert.equal(res.ok, true);
  });

  const loaded = loadRecentCvDrafts(storage);
  assert.equal(loaded.length, MAX_RECENT_CV_DRAFTS);
  assert.deepEqual(
    loaded.map((d) => d.formData.personal.fullName),
    ['Draft Four', 'Draft Three', 'Draft Two'],
  );
  assert.equal(storage.map.has(CV_RECENT_DRAFTS_STORAGE_KEY), true);
});

test('Recent Use migrates meaningful legacy v2 drafts once and allows clean deletion', () => {
  const storage = createMemoryStorage();
  const legacyForm = createCvFormFromPreset('painter', 'zurich-timeline', 'bn');
  legacyForm.personal.fullName = 'Samir Hasan';

  saveCvDraft(
    {
      view: 'editor',
      templateConfirmed: true,
      activeSection: 'hobbies',
      pageSize: 'Letter',
      hasCustomTemplateChoice: true,
      customFilename: 'samir.pdf',
      formData: legacyForm,
    },
    storage,
  );

  const migrated = loadRecentCvDrafts(storage);
  assert.equal(migrated.length, 1);
  assert.equal(migrated[0]?.formData.personal.fullName, 'Samir Hasan');
  assert.equal(migrated[0]?.activeSection, 'hobbies');
  assert.equal(migrated[0]?.pageSize, 'Letter');
  assert.equal(storage.map.has(CV_DRAFT_STORAGE_KEY), false);

  const remaining = removeRecentCvDraft(migrated[0].id, storage);
  assert.equal(remaining.length, 0);
  assert.equal(loadRecentCvDrafts(storage).length, 0);

  clearAllRecentCvDrafts(storage);
  assert.equal(storage.map.size, 0);
});

test('Recent Use trims oldest drafts gracefully when storage quota rejects multi-draft payload', () => {
  const firstForm = createCvFormFromPreset('electrician', 'obsidian-rail', 'en');
  firstForm.personal.fullName = 'Older Person';
  firstForm.summary = 'A'.repeat(2500);

  const secondForm = createCvFormFromPreset('painter', 'cobalt-banner', 'en');
  secondForm.personal.fullName = 'Newest Person';
  secondForm.summary = 'B'.repeat(2500);

  // Measure single-entry size and cap storage just below 2 combined entries.
  const probe = createMemoryStorage();
  upsertRecentCvDraft(
    {
      id: 'd2',
      view: 'editor',
      templateConfirmed: true,
      activeSection: 'summary',
      pageSize: 'A4',
      hasCustomTemplateChoice: true,
      customFilename: '',
      formData: secondForm,
    },
    probe,
  );
  const singlePayloadLen = probe.getItem(CV_RECENT_DRAFTS_STORAGE_KEY)?.length ?? 0;
  const tightStorage = createMemoryStorage(singlePayloadLen + 200);

  upsertRecentCvDraft(
    {
      id: 'd1',
      view: 'editor',
      templateConfirmed: true,
      activeSection: 'summary',
      pageSize: 'A4',
      hasCustomTemplateChoice: true,
      customFilename: '',
      formData: firstForm,
    },
    tightStorage,
  );

  const secondRes = upsertRecentCvDraft(
    {
      id: 'd2',
      view: 'editor',
      templateConfirmed: true,
      activeSection: 'summary',
      pageSize: 'A4',
      hasCustomTemplateChoice: true,
      customFilename: '',
      formData: secondForm,
    },
    tightStorage,
  );

  assert.equal(secondRes.ok, true);
  assert.equal(secondRes.drafts.length, 1);
  assert.equal(secondRes.drafts[0]?.formData.personal.fullName, 'Newest Person');
});
