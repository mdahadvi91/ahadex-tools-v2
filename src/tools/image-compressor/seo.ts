/**
 * SEO metadata for the Image Compressor tool.
 * Consumed by the page metadata builder and SEO validation scripts.
 */

import type { PageMetadata } from '../../platform/seo/metadata';

export const metadata: PageMetadata = {
  title: 'Free Image Compressor – Reduce JPG, PNG & WebP (No Upload)',
  description:
    'Compress JPG, PNG, WebP, GIF & AVIF photos in batches right in your browser. Zero uploads, no watermark, no signup—shrink files for web, email & form limits.',
  path: '/image-compressor/',
  canonicalPath: '/image-compressor/',
  ogImage: 'https://ahadex.online/og/image-compressor.png',
  image: '/og/image-compressor.png',
  type: 'website',
  indexable: true,
  noIndex: false,
};

export const ogImageAlt = 'Image Compressor tool preview showing before and after file sizes';

export default metadata;
