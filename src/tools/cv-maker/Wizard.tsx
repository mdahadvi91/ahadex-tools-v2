/**
 * Interactive 4-stage workflow summary and CV Builder studio workspace wrapper.
 */

import type { AppLocale } from '../../i18n/config';
import { useLocale } from '../../i18n/context';
import Tool from './Tool';
import { CV_MAKER_TRANSLATIONS } from './translations';

const WORKFLOW_STEPS_BY_LOCALE: Record<
  AppLocale,
  ReadonlyArray<{ readonly number: string; readonly title: string; readonly detail: string }>
> = {
  en: [
    {
      number: '01',
      title: 'Browse 20 Templates',
      detail: 'Ready-made demo CVs with photo, experience, skills & hobbies',
    },
    {
      number: '02',
      title: 'Profession & CV Language',
      detail: 'Preview template, pick role & choose EN, বাংলা, or العربية CV',
    },
    {
      number: '03',
      title: 'Step-by-Step Live Editor',
      detail: 'Edit Name, Photo, Summary, Work, Education, Skills & Hobby',
    },
    {
      number: '04',
      title: 'Export & Download PDF',
      detail: 'Choose Page Setup (A4, Letter, or Legal) and download',
    },
  ],
  bn: [
    {
      number: '০১',
      title: '২০টি টেমপ্লেট দেখুন',
      detail: 'ছবি, অভিজ্ঞতা, দক্ষতা ও শখসহ সম্পূর্ণ রেডি ডেমো CV',
    },
    {
      number: '০২',
      title: 'পেশা ও CV ভাষা বাছুন',
      detail: 'বড় প্রিভিউ দেখে পেশা এবং বাংলা, ইংরেজি বা আরবি CV নির্বাচন',
    },
    {
      number: '০৩',
      title: 'ধাপে ধাপে লাইভ এডিটর',
      detail: 'উপরে প্রিভিউ দেখে নিচে নাম, ছবি, সারসংক্ষেপ ও অভিজ্ঞতা লিখুন',
    },
    {
      number: '০৪',
      title: 'পেজ সেটআপ ও ডাউনলোড',
      detail: 'A4, Letter বা Legal মাপ নির্বাচন করে সরাসরি PDF সেভ করুন',
    },
  ],
  ar: [
    {
      number: '٠١',
      title: 'تصفح ٢٠ قالباً جاهزاً',
      detail: 'سير ذاتية تجريبية مكتملة بالصورة والخبرة والمهارات والهوايات',
    },
    {
      number: '٠٢',
      title: 'المهنة ولغة السيرة الذاتية',
      detail: 'معاينة القالب ثم اختيار المهنة ولغة السيرة (عربي / إنجليزي / بنغالي)',
    },
    {
      number: '٠٣',
      title: 'محرر مباشر خطوة بخطوة',
      detail: 'تعديل الاسم والصورة والملخص والخبرة والتعليم والمهارات والهوايات',
    },
    {
      number: '٠٤',
      title: 'إعداد الصفحة وتنزيل PDF',
      detail: 'مراجعة السيرة المكتملة واختيار A4 أو Letter أو Legal ثم التنزيل',
    },
  ],
};

export default function Wizard() {
  const { locale } = useLocale();
  const wizardT = CV_MAKER_TRANSLATIONS[locale].wizard;
  const steps = WORKFLOW_STEPS_BY_LOCALE[locale];

  return (
    <section aria-label={wizardT.workspaceLabel} data-cv-wizard-section="true" className="bg-white">
      <div data-cv-no-print="true" className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <ol className="hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.number}
              className="rounded-xl border border-[#e6e2d8] bg-[#faf8f5] px-4 py-3"
            >
              <span className="font-mono text-xs font-semibold text-brand-700 tabular-nums">
                {step.number}.
              </span>{' '}
              <span className="text-xs font-semibold text-slate-900">{step.title}</span>
              <p className="mt-0.5 text-xs text-slate-600">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
      <Tool />
    </section>
  );
}
