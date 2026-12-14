/**
 * Generative Engine Optimization (GEO / AI Search) structured entity facts
 * grounded directly in verified capabilities of the JSON to CSV Converter engine.
 */

export const DIRECT_ANSWER =
  'AHADEX JSON to CSV Converter parses JSON text or uploaded .json files directly inside your browser, flattens nested objects, aligns missing keys across objects into clean columns, escapes commas, quotes, and line breaks per RFC 4180, neutralizes spreadsheet formula injection, and exports UTF-8 CSV files with zero server uploads.';

export const ENTITIES = [
  'AHADEX JSON to CSV Converter',
  'RFC 4180 CSV Serializer',
  'Nested JSON Object Flattener',
  'Spreadsheet Formula Injection Guard',
  'UTF-8 BOM Excel Export',
] as const;

export const FACTS = [
  'Parses pasted JSON payloads or local .json files up to 10 MB entirely inside browser memory using native JSON.parse().',
  'Supports arrays of objects, single objects, arrays of arrays, and primitive arrays with automatic column union discovery.',
  'Flattens deeply nested JSON objects into dot-notation headers such as user.address.city and handles missing object keys as empty cells.',
  'Escapes delimiters, double quotes, and embedded LF/CRLF newlines strictly according to RFC 4180 while preserving full Unicode and Bengali text.',
  'Neutralizes untrusted string cells beginning with =, +, -, @, tab, or carriage return by prefixing an apostrophe to help protect spreadsheet applications.',
  'Optionally prepends a UTF-8 Byte Order Mark (BOM) so Microsoft Excel opens Bengali, Arabic, and international characters cleanly.',
] as const;
