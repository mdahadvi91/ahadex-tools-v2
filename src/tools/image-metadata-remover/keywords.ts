/**
 * Keyword map for Image Metadata & EXIF Remover.
 * Unique non-overlapping queries dedicated to metadata/EXIF/GPS inspection and scrubbing.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'image metadata remover',
  secondary: [
    'exif remover',
    'remove metadata from image',
    'remove exif data online',
    'remove image metadata online',
    'exif data remover online',
    'photo metadata remover',
    'remove metadata from photos',
    'remove image location data',
    'remove gps data from photo',
    'remove photo information online',
  ],
  longTail: [
    'how to remove exif data from a photo',
    'remove gps location from photos before sharing',
    'remove camera information from image',
    'remove metadata from jpg image',
    'remove exif data without uploading image',
    'clean image metadata online',
    'remove personal information from photos',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
