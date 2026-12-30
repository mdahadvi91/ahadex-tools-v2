/**
 * Interactive workspace wrapper for the Fullscreen Image Resizer Pro Studio.
 */

import { useLocale } from '../../i18n/context';
import Tool from './Tool';
import { IMAGE_RESIZER_TRANSLATIONS } from './translations';

export default function Wizard() {
  const { locale } = useLocale();
  const w = IMAGE_RESIZER_TRANSLATIONS[locale].wizard;

  return (
    <section aria-label={w.workspaceAria} className="relative">
      <Tool />
    </section>
  );
}
