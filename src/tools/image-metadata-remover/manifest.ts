/**
 * Image Metadata & EXIF Remover tool manifest (filesystem-discovered).
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'image-metadata-remover',
  path: '/image-metadata-remover/',
  title: 'Image Metadata & EXIF Remover – Strip GPS & Photo Info Free',
  description:
    'Inspect and remove EXIF, GPS location, camera tags, XMP, and text chunks from JPG, PNG, and WebP photos locally in your browser without server uploads.',
  locales: {
    en: {
      shortName: 'EXIF Remover',
      title: 'Image Metadata & EXIF Remover – Strip GPS & Photo Info Free',
      description:
        'Inspect and remove EXIF, GPS location, camera tags, XMP, and text chunks from JPG, PNG, and WebP photos locally in your browser without server uploads.',
    },
    bn: {
      shortName: 'EXIF রিমুভার',
      title: 'ইমেজ মেটাডাটা ও EXIF রিমুভার - ছবি থেকে GPS ও ক্যামেরা তথ্য মুছুন',
      description:
        'আপলোড ছাড়াই ব্রাউজারে JPG, PNG ও WebP ছবি থেকে EXIF, GPS লোকেশন, ক্যামেরার মডেল, XMP ও গোপন মেটাডাটা নিরাপদে পরীক্ষা ও সম্পূর্ণ মুছে ফেলুন।',
    },
    ar: {
      shortName: 'إزالة بيانات EXIF',
      title: 'أداة إزالة بيانات الصور و EXIF - حذف الموقع الجغرافي مجاناً',
      description:
        'افحص وأزل بيانات EXIF وإحداثيات GPS ونوع الكاميرا وملفات XMP والتعليقات من صور JPG وPNG وWebP محلياً في متصفحك دون رفع أي ملفات أو فقدان الجودة.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 9,
  requiresConsent: false,
};

export default manifest;
