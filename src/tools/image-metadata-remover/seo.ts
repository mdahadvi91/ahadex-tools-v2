/**
 * SEO metadata module for Image Metadata & EXIF Remover.
 */

import type { PageMetadata } from '../../platform/seo/metadata';

export const metadata: PageMetadata = {
  title: 'Image Metadata Remover – Strip EXIF & GPS Free | AHADEX',
  description:
    'Strip EXIF camera data, GPS location, XMP & text chunks from iPhone, Android & DSLR JPG, PNG or WebP photos before sharing—100% local, zero server uploads.',
  path: '/image-metadata-remover/',
  canonicalPath: '/image-metadata-remover/',
  ogImage: 'https://ahadex.online/og/image-metadata-remover.png',
  image: '/og/image-metadata-remover.png',
  type: 'website',
  indexable: true,
  noIndex: false,
};

export const ogImageAlt =
  'AHADEX Image Metadata & EXIF Remover inspecting GPS coordinates and camera EXIF tags locally';

export default metadata;
