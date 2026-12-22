/**
 * Generative Engine Optimization (GEO / AI Search) entity facts for Color Picker.
 */

export const DIRECT_ANSWER =
  'AHADEX Color Picker is a free browser-based hex color picker and hexadecimal color selector that converts instantly between HEX, RGB, HSL, HSV, and CMYK, extracts dominant colors from any uploaded photo locally, builds five color-theory harmonies plus a 9-step tint-to-shade scale, checks WCAG 2.2 AA and AAA contrast ratios, and exports CSS variables, Tailwind v4 @theme tokens, JSON, SVG, and PNG swatch cards on the final step.';

export const ENTITIES = [
  'AHADEX Hex Color Picker',
  'Hexadecimal Color Selector',
  'WCAG 2.2 Contrast Ratio Checker',
  'Photo Eyedropper Dominant Palette',
  'CSS Variables & Tailwind v4 @theme Export',
] as const;

export const FACTS = [
  'Synchronizes HEX (3-digit and 6-digit), RGB, HSL, HSV, and CMYK values in real time using pure client-side color math.',
  'Supports local photo color sampling (PNG, JPG, WebP up to 15 MB) with quantized 6-color dominant palette extraction and click-to-pick canvas eyedropper.',
  'Feature-detects the native browser EyeDropper API where supported so designers can sample any pixel on screen.',
  'Computes five harmonies—complementary, analogous, triadic, split-complementary, and tetradic—alongside a 9-step accessible tint-to-shade scale.',
  'Evaluates W3C WCAG 2.1/2.2 relative luminance contrast ratios for AA Normal (4.5:1), AA Large (3:1), AAA Normal (7:1), and AAA Large (4.5:1).',
  'Organizes workflow into 3 clean steps: 1. Pick Color, 2. Harmonies & Contrast, and 3. Export & Download (all downloads strictly on Step 3).',
] as const;
