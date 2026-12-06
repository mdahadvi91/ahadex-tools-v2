import type { AppLocale, LocaleDescriptor, TextDirection } from './config';

export interface LocaleUiSwitcherLabels {
  readonly buttonAriaLabel: string;
  readonly menuAriaLabel: string;
  readonly activeHeading: string;
  readonly currentBadge: string;
  readonly switchHint: string;
}

export interface LocaleContextValue {
  readonly locale: AppLocale;
  readonly dir: TextDirection;
  readonly descriptor: LocaleDescriptor;
  readonly basePath: string;
  readonly localizePath: (rawPath: string) => string;
  readonly localizeHref: (rawHref: string) => string;
  readonly switchLocale: (nextLocale: AppLocale) => void;
  readonly isLocaleLoaded: (locale: AppLocale) => boolean;
}
