/**
 * Tool-local editorial documentation and SEO/GEO/AdSense helpful content
 * for AHADEX Image Metadata & EXIF Remover.
 */

import { DIRECT_ANSWER } from './geo';

export { DIRECT_ANSWER };

export interface ContentSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly list?: readonly string[];
}

export interface FAQItem {
  readonly question: string;
  readonly answer: string;
}

export const HERO = {
  h1: 'Free Image Metadata & EXIF Remover',
  tagline:
    'Inspect hidden GPS coordinates, camera specs, XMP, and timestamps in JPG, PNG, and WebP files, then strip them losslessly before sharing.',
  directAnswer: DIRECT_ANSWER,
  trustSignals: [
    'Processed locally in your browser',
    'No server file uploads',
    'Lossless pixel preservation',
  ] as const,
} as const;

export const SECTIONS: readonly ContentSection[] = [
  {
    heading: 'Why Inspect and Remove Metadata from Photos Before Sharing?',
    paragraphs: [
      'Every time you capture a photograph on a smartphone, mirrorless body, or DSLR camera, the device writes structured technical and personal headers alongside the image pixels. Inside JPEG APP1, PNG eXIf, or WebP EXIF blocks, you will often find exact GPS latitude and longitude coordinates, altitude readings, lens and body serial numbers, camera make and model, capture timestamps with time zone offsets, and editing software signatures.',
      'When you attach an uncleaned photo to an email, upload it to a marketplace listing, post it to a forum, or submit identity verification files, recipients can extract those embedded coordinates and device details using simple viewer tools. Removing image metadata before sharing keeps your home address, travel history, and device identifiers private while keeping the visible picture sharp.',
    ],
    list: [
      'Protect home and workplace privacy when selling items on classifieds or peer-to-peer marketplaces.',
      'Prevent automatic leakage of smartphone GPS coordinates, timestamps, and timezone offsets in forum uploads.',
      'Strip Adobe XMP editing history, author names, IPTC tags, and PNG text comments (including embedded generation prompts).',
      'Reduce minor header bloat cleanly without re-encoding or blurring delicate details in your original photograph.',
    ],
  },
  {
    heading: 'What Metadata Formats This EXIF Remover Inspects and Strips',
    paragraphs: [
      'Many lightweight canvas scripts blindly redraw an image into a new JPEG, which silently degrades visual sharpness and re-quantizes crisp lines. AHADEX Image Metadata & EXIF Remover operates directly on binary file segments whenever possible so your actual pixel data remains untouched.',
      'For JPEG images, the binary scanner walks every marker segment between SOI (FF D8) and Start of Scan (FF DA). It decodes Little-Endian and Big-Endian TIFF directories inside EXIF blocks, parses Adobe XMP XML packets, flags IPTC/Photoshop 8BIM blocks, detects JPEG COM comments, and reveals embedded IFD1 thumbnail previews. When cleaning, the tool deletes sensitive metadata segments and copies the original Huffman scan stream byte-for-byte.',
    ],
    list: [
      'JPEG (.jpg, .jpeg): Strips APP1 EXIF/GPS/XMP, APP12/APP13 IPTC, embedded IFD1 thumbnails, and COM comments losslessly.',
      'PNG (.png): Removes eXIf (TIFF/GPS), tEXt, zTXt, iTXt (XMP/prompts), and tIME modification timestamps while preserving IHDR and IDAT pixel chunks.',
      'WebP (.webp): Parses RIFF chunk layout, strips EXIF and XMP chunks, updates VP8X feature flags, and recalculates the RIFF length header safely.',
      'Optional ICC Color Profile preservation: Keep APP2 / iCCP / ICCP profiles intact for accurate print and Display P3 colors, or scrub them too for maximum minimalism.',
    ],
  },
  {
    heading: 'Real-World Examples: When Metadata Removal Saves You Trouble',
    paragraphs: [
      'Consider a seller taking three photos of a bicycle or apartment balcony in their driveway before posting them online. Even if the photos show zero street signs, the GPS IFD tags inside those JPEGs pin down latitude and longitude within a few meters. Scanning those files first highlights the exact GPS Decimal Degrees warning so you can strip them in one click.',
      'Similarly, designers exporting PNG assets or web mockups frequently overlook tIME timestamps and tEXt software tags identifying workstation usernames or editing tools. Running a quick batch pass through the EXIF data remover strips every ancillary text chunk and outputs verified clean copies packaged neatly in a single ZIP archive.',
    ],
  },
  {
    heading: 'Fixing Sideways Mobile Photos Before Stripping Orientation Tags',
    paragraphs: [
      'Smartphones rarely rotate raw sensor pixels when you shoot in portrait mode. Instead, the camera writes pixels sideways in landscape order and stores an EXIF Orientation number (such as 6 for 90 degrees clockwise or 8 for 270 degrees) inside IFD0 so photo viewers know how to display it upright.',
      'If a metadata stripper deletes that Orientation tag without adjusting rotated pixels, an older image viewer may display the cleaned photo sideways. Whenever AHADEX detects an Orientation value greater than 1 in a JPEG, our optional orientation-fix toggle uses your browser’s native pixel decoder to bake the upright rotation directly into the image before removing all remaining EXIF blocks.',
    ],
  },
  {
    heading: 'Troubleshooting Metadata Removal Issues',
    paragraphs: [
      'If an uploaded image displays fewer tags than expected, social media apps such as WhatsApp, Instagram, or messaging clients may have already stripped EXIF headers before you saved the file to your device. Conversely, if a photo still carries an ICC color profile tag after cleaning, check whether "Preserve ICC color profile" is turned on—ICC profiles govern monitor color rendering rather than location or identity, and turning that toggle off deletes color profiles as well.',
    ],
    list: [
      'Rotated portrait JPG looks sideways after upload: Enable "Auto-fix rotated orientation" before clicking Remove Metadata.',
      'SVG, HEIC, or RAW file rejected: Convert HEIC/RAW to JPG, PNG, or WebP first; SVG text documents are blocked for security.',
      'Large photo batch feels slow on mobile: Process groups of 10 to 20 files at once so browser tab memory stays comfortable.',
      'No tags reported on scan: Your image contains no parsed EXIF, GPS, XMP, IPTC, or comment headers.',
    ],
  },
  {
    heading: 'How to Remove EXIF Data Safely Before Publishing Online',
    paragraphs: [
      'After clicking Remove Metadata, AHADEX automatically runs a second binary verification pass over every cleaned file in memory. Instead of asking you to guess whether stripping succeeded, the results panel shows before-and-after tag counts alongside exact byte savings so you can confirm zero GPS coordinates or camera tags remain before downloading.',
    ],
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Drop Photos & Inspect Live Metadata',
    body: 'Select up to 30 JPG, PNG, or WebP files. Your browser scans binary headers immediately and flags GPS coordinates, camera models, dates, XMP, and text chunks.',
  },
  {
    step: 2,
    title: 'Filter Tags & Choose Cleaning Preferences',
    body: 'Review extracted values across GPS, camera, software, or color tabs. Decide whether to keep ICC color profiles and whether to bake rotated portrait orientation.',
  },
  {
    step: 3,
    title: 'Strip & Download Verified Clean Images',
    body: 'Click Remove Metadata to scrub segments locally, verify that tracking tags dropped to zero, and save individual clean photos or one batch ZIP archive.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'Private Marketplace & Classifieds Listings',
    body: 'Strip smartphone GPS latitude and longitude from furniture, electronics, and vehicle photos taken outside your home.',
  },
  {
    title: 'Journalism, Whistleblowing & Civic Reporting',
    body: 'Scrub camera serial numbers, timestamps, and author metadata from field photographs before publishing or sharing.',
  },
  {
    title: 'Web Publishing & Lightweight Asset Prep',
    body: 'Remove bulky 50 KB XMP packets, Photoshop 8BIM headers, and IFD1 thumbnails from hero banners and blog images.',
  },
  {
    title: 'Identity & Document Verification Prep',
    body: 'Verify exactly what device strings or timestamps are embedded in scanned JPEG or PNG attachments prior to submission.',
  },
] as const;

export const SUPPORTED_FORMATS = [
  {
    name: 'JPEG (.jpg, .jpeg)',
    mime: 'image/jpeg',
    handling: 'Lossless binary segment stripping (optional orientation bake)',
    note: 'Inspects and removes EXIF, GPS, XMP, IPTC/APP13, IFD1 thumbnails, and COM comments.',
  },
  {
    name: 'PNG (.png)',
    mime: 'image/png',
    handling: 'Lossless PNG chunk filtering (preserves IDAT pixels & CRCs)',
    note: 'Inspects and deletes eXIf, tEXt, zTXt, iTXt, and tIME modification timestamps.',
  },
  {
    name: 'WebP (.webp)',
    mime: 'image/webp',
    handling: 'Lossless RIFF chunk filtering & VP8X flag synchronization',
    note: 'Strips EXIF and XMP chunks safely, including animated WebP sequences.',
  },
] as const;

export const PRIVACY = {
  heading: 'Local Browser Privacy & Zero Server Uploads',
  paragraphs: [
    'A privacy tool should never require you to upload sensitive personal photos containing home GPS coordinates to an unknown server just to clean them. AHADEX Image Metadata & EXIF Remover executes its entire binary parser and stripper inside your own browser tab using standard ArrayBuffer APIs.',
    'No image bytes, GPS coordinates, filenames, or extracted metadata tags ever leave your device or touch a remote backend. Because everything stays in temporary tab memory, closing the page clears all loaded images immediately.',
  ],
} as const;

export const LIMITATIONS = {
  heading: 'Honest Limitations & Unsupported Metadata Scope',
  list: [
    'Supported containers are binary JPG/JPEG, PNG, and WebP up to 25 MB per file (30 files / 150 MB max per batch).',
    'Apple HEIC/HEIF, camera RAW formats (CR2, NEF, ARW, DNG), GIF, TIFF, AVIF, PDF, and SVG files are not supported here.',
    'Proprietary camera MakerNote sub-IFDs inside unknown JPEG APPn blocks are removed as whole APPn segments without individual tag decoding; undocumented private chunks outside standard eXIf/tEXt/zTXt/iTXt/tIME/EXIF/XMP/ICCP are not modified.',
    'Watermark text, visible timestamps, or steganographic signals embedded in image pixel arrays cannot be removed by header stripping.',
    'If you enable "Auto-fix rotated orientation" on a rotated smartphone JPEG (Orientation > 1), the tool re-encodes that single image at high quality (0.94 JPEG) so portrait alignment stays upright after removing the Orientation tag.',
  ],
} as const;

export const FAQ: readonly FAQItem[] = [
  {
    question: 'Does removing EXIF data reduce image quality?',
    answer:
      'No—by default, AHADEX removes JPEG APP1/APP13/COM markers, PNG metadata chunks, and WebP EXIF/XMP chunks at the container level without decompressing or re-encoding pixels. Your visible scan stream remains un-recompressed, except when a rotated smartphone JPEG needs pixel orientation baking.',
  },
  {
    question: 'Can this tool detect and remove GPS location coordinates from photos?',
    answer:
      'Yes. The binary TIFF/GPS parser reads GPS IFD tags inside JPEG APP1 EXIF, PNG eXIf, and WebP EXIF chunks, converts DMS coordinates into readable decimal latitude/longitude, highlights the location risk, and deletes the entire GPS IFD directory cleanly.',
  },
  {
    question: 'Are my photos uploaded to AHADEX servers during inspection or removal?',
    answer:
      'Never. Every inspection and metadata removal step runs locally in your browser using JavaScript typed arrays. You can inspect the network panel and confirm zero image payloads are transmitted.',
  },
  {
    question: 'Should I keep ICC color profiles when stripping metadata?',
    answer:
      'If you work with wide-gamut Display P3 or print-calibrated photos, keeping the ICC color profile preserves accurate tones across monitors. ICC profiles do not contain GPS coordinates, camera serial numbers, or personal names. Uncheck the option if you want absolute zero extra segments.',
  },
  {
    question: 'Why does a cleaned portrait photo sometimes look sideways in other tools?',
    answer:
      'Many phones store portrait photos rotated 90 degrees sideways in pixels and rely on an EXIF Orientation tag (for example, value 6) to rotate them on display. Deleting that tag without baking orientation makes older viewers show the raw sideways pixels. Keeping "Auto-fix rotated orientation" enabled avoids that issue automatically.',
  },
  {
    question: 'What hidden metadata can PNG and WebP files contain?',
    answer:
      'Modern PNG files support official eXIf chunks plus tEXt, zTXt, iTXt, and tIME chunks that frequently store Adobe XMP XML, software names, copyright strings, UTC creation times, and embedded AI generation text. WebP files carry EXIF and XMP RIFF chunks controlled by VP8X flags. AHADEX inspects and removes them all.',
  },
  {
    question: 'Can I clean multiple photos at once and download them together?',
    answer:
      'Yes. Drop up to 30 JPG, PNG, or WebP images at once, inspect tags per file, click Remove Metadata, and download individual cleaned files or package the entire batch into a single ZIP file.',
  },
  {
    question: 'Why did my uploaded social media photo show zero EXIF tags?',
    answer:
      'Most messaging and social platforms strip EXIF and GPS tags automatically when compressing uploads. If our scanner shows 0 sensitive tags right after upload, your copy is already free of hidden camera and location data.',
  },
  {
    question: 'Does metadata removal erase visible date stamps printed on the photo?',
    answer:
      'No. Metadata removal cleans hidden header fields inside the file structure. Any date stamp or watermark rendered directly into visible pixels remains part of the picture.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'Compress Image', path: '/image-compressor/' },
  { label: 'Resize Image', path: '/image-resizer/' },
  { label: 'Image to PDF Converter', path: '/image-to-pdf/' },
  { label: 'Remove Background', path: '/remove-background/' },
  { label: 'Privacy Policy', path: '/privacy-policy/' },
] as const;

export const REFERENCES = [
  {
    label: 'CIPA DC-008 Exif 2.32 Specification (Camera & Imaging Products Association)',
    url: 'https://www.cipa.jp/std/documents/e/DC-X008-Translation-2019-E.pdf',
    note: 'Official standard defining EXIF APP1, TIFF IFD structures, and GPS IFD tags.',
  },
  {
    label: 'W3C Portable Network Graphics (PNG) Specification – Ancillary Chunks',
    url: 'https://www.w3.org/TR/png/',
    note: 'Defines eXIf, tEXt, zTXt, iTXt, tIME, and iCCP PNG chunk structure.',
  },
  {
    label: 'Google WebP RIFF Container Specification',
    url: 'https://developers.google.com/speed/webp/docs/riff_container',
    note: 'Documents VP8X capability flags along with EXIF, XMP, and ICCP WebP chunks.',
  },
] as const;
