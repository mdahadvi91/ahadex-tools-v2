/**
 * SEO metadata for the Image Compressor tool.
 * Consumed by the page metadata builder and SEO validation scripts.
 */

import type { PageMetadata } from '../../platform/seo/metadata';

export const metadata: PageMetadata = {
  title: 'Image Compressor - Compress JPG, PNG, WebP in Your Browser',
  description:
    'Compress images without uploading. Works on JPG, PNG, WebP, GIF and AVIF. Free, no signup, files stay local, no unconsented analytics.',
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
