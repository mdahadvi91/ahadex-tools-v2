/**
 * Domain types for the privacy-first AHADEX Free CV Builder & CV Maker tool.
 */

import type { AppLocale } from '../../i18n/config';

export type CvTemplateLayout =
  | 'left-sidebar'
  | 'right-sidebar'
  | 'classic-top'
  | 'split-banner'
  | 'timeline'
  | 'minimal-swiss'
  | 'boxed-grid'
  | 'compact-dense'
  | 'editorial-serif'
  | 'monogram-corner';

export type CvTemplateCategory = 'all' | 'ats' | 'sidebar' | 'creative' | 'technical' | 'minimal';

export type CvFontStyle = 'sans' | 'serif' | 'mono-accent';

export type CvPhotoShape = 'circle' | 'rounded' | 'square';

export type CvSectionStyle = 'rule' | 'pill' | 'bar' | 'dot';

export type CvDemoPortraitKey = 'trades' | 'creative' | 'healthcare' | 'executive';

export type CvWorkspaceView = 'gallery' | 'template-preview' | 'editor' | 'export';

export type CvEditorSectionId =
  'setup' | 'photo' | 'personal' | 'summary' | 'experience' | 'education' | 'skills' | 'hobbies';

export type CvPhotoPlacement = 'slot' | 'custom';

export type CvPageSize = 'A4' | 'Letter' | 'Legal';

export interface CvTemplate {
  readonly id: string;
  readonly name: string;
  readonly tagline: string;
  readonly category: Exclude<CvTemplateCategory, 'all'>;
  readonly layout: CvTemplateLayout;
  readonly primaryColor: string;
  readonly accentColor: string;
  readonly surfaceColor: string;
  readonly sidebarColor: string;
  readonly sidebarTextColor: string;
  readonly fontStyle: CvFontStyle;
  readonly photoShape: CvPhotoShape;
  readonly sectionStyle: CvSectionStyle;
  readonly badge: string;
  readonly supportsPhotoSlot?: boolean;
}

export interface CvPersonalDetails {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  photoDataUrl: string | null;
  photoOffsetX?: number;
  photoOffsetY?: number;
  photoZoom?: number;
  photoPlacement?: CvPhotoPlacement;
  photoPageX?: number;
  photoPageY?: number;
}

export interface CvExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

export interface CvEducationItem {
  id: string;
  degree: string;
  school: string;
  location: string;
  graduationYear: string;
  details: string;
}

export interface CvFormData {
  templateId: string;
  professionId: string;
  cvLanguage?: AppLocale;
  personal: CvPersonalDetails;
  summary: string;
  experiences: CvExperienceItem[];
  educations: CvEducationItem[];
  skills: string[];
  hobbies: string[];
  languages: string[];
  certifications: string[];
}

export interface ProfessionPreset {
  readonly id: string;
  readonly title: string;
  readonly categoryLabel: string;
  readonly shortHint: string;
  readonly recommendedTemplateId: string;
  readonly recommendedTemplateIds: readonly string[];
  readonly demoPortraitKey: CvDemoPortraitKey;
  readonly demoName: string;
  readonly demoEmail: string;
  readonly demoPhone: string;
  readonly demoLocation: string;
  readonly demoWebsite: string;
  readonly headline: string;
  readonly summary: string;
  readonly summarySnippets: readonly string[];
  readonly experiences: readonly Omit<CvExperienceItem, 'id'>[];
  readonly educations: readonly Omit<CvEducationItem, 'id'>[];
  readonly skills: readonly string[];
  readonly hobbies: readonly string[];
  readonly languages: readonly string[];
  readonly certifications: readonly string[];
}

export interface CvValidationResult {
  readonly valid: boolean;
  readonly reason?: string;
}

export interface CvPdfBuildInput {
  readonly data: CvFormData;
  readonly template: CvTemplate;
  readonly pageSize?: CvPageSize;
  readonly cvLanguage?: AppLocale;
  readonly photoBytes?: Uint8Array;
  readonly photoMime?: 'image/jpeg' | 'image/png';
}

export interface CvPdfBuildResult {
  readonly bytes: Uint8Array;
  readonly pageCount: number;
  readonly outputSize: number;
  readonly durationMs: number;
}
