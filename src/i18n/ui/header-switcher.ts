import type { AppLocale } from '../config';
import type { LocaleUiSwitcherLabels } from '../types';

export const HEADER_SWITCHER_LABELS: Record<AppLocale, LocaleUiSwitcherLabels> = {
  en: {
    buttonAriaLabel: 'Change website language',
    menuAriaLabel: 'Select language',
    activeHeading: 'Language',
    currentBadge: 'Active',
    switchHint: 'Switch site language',
  },
  bn: {
    buttonAriaLabel: 'ওয়েবসাইটের ভাষা পরিবর্তন করুন',
    menuAriaLabel: 'ভাষা নির্বাচন করুন',
    activeHeading: 'ভাষা',
    currentBadge: 'চালু',
    switchHint: 'সাইটের ভাষা বদলান',
  },
  ar: {
    buttonAriaLabel: 'تغيير لغة الموقع',
    menuAriaLabel: 'اختر اللغة',
    activeHeading: 'اللغة',
    currentBadge: 'نشط',
    switchHint: 'تبديل لغة الموقع',
  },
};
