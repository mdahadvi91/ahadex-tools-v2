/**
 * Tool-local editorial documentation and SEO/GEO/AdSense helpful content
 * for AHADEX JSON to CSV Converter.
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
  h1: 'Free JSON to CSV Converter',
  tagline:
    'Convert nested JSON objects and API arrays into clean, spreadsheet-ready CSV tables directly in your browser with zero uploads.',
  directAnswer: DIRECT_ANSWER,
  trustSignals: [
    '100% browser-based parsing',
    'Zero server uploads',
    'Formula-safe RFC 4180 CSV',
  ] as const,
} as const;

export const SECTIONS: readonly ContentSection[] = [
  {
    heading: 'Why Convert JSON Data to CSV Format Locally?',
    paragraphs: [
      'REST APIs, NoSQL databases, analytics exports, webhook logs, and modern web configurations store records as structured JSON. While JSON excels for nested application state, non-engineering teammates, accountants, researchers, and spreadsheet users rely on tabular Comma-Separated Values (CSV) files for filtering, pivot tables, auditing, and reporting in Microsoft Excel, Google Sheets, or LibreOffice Calc.',
      'Uploading internal customer lists, order exports, medical records, or production API dumps to third-party online converters creates an unnecessary privacy exposure. AHADEX JSON to CSV Converter executes native JSON parsing, object flattening, cell escaping, and CSV serialization inside your own browser tab so sensitive payloads never travel across remote servers.',
    ],
    list: [
      'Flatten deeply nested objects into dot-separated columns such as customer.billing.city or keep nested objects serialized as compact JSON strings.',
      'Automatically discover the union of all keys across inconsistent objects and fill missing properties with clean empty cells.',
      'Protect spreadsheets against CSV formula injection by neutralizing untrusted string cells beginning with =, +, -, @, tab, or carriage return.',
      'Preserve Unicode scripts including Bengali (বাংলা), Arabic (العربية), accents, and emoji cleanly with optional UTF-8 BOM output for Microsoft Excel.',
    ],
  },
  {
    heading: 'How Nested Objects, Arrays, and Missing Fields Are Handled',
    paragraphs: [
      'Real-world JSON datasets rarely share identical schemas across every record. Item 1 might include an address object and discount code while Item 2 omits both keys. Instead of discarding sparse columns or crashing on mismatched keys, our converter scans the entire dataset first to build a stable ordered header list containing every unique key encountered, placing empty cells wherever a row omits a field.',
      'When Flatten Nested Objects is turned on, nested plain objects expand automatically using dot notation. For example, {"id": 101, "user": {"name": "Nadia", "city": "Dhaka"}} turns into columns id, user.name, and user.city. Arrays inside records can either remain readable JSON arrays (such as ["admin","editor"]) or be joined with semicolons (admin; editor) when all elements are scalar values.',
    ],
  },
  {
    heading: 'RFC 4180 Escaping, Delimiters, and Multilingual UTF-8 Support',
    paragraphs: [
      'Comma-separated exports break easily when descriptions include commas, line breaks, or quotation marks. AHADEX follows RFC 4180 quoting rules strictly: any cell containing your selected delimiter, a double quote character, or an embedded CR or LF newline is wrapped in double quotes, and every inner double quote is doubled automatically so spreadsheet parsers preserve multi-line notes accurately.',
      'Because Microsoft Excel on Windows sometimes misinterprets plain UTF-8 files without a Byte Order Mark, the UTF-8 BOM option is enabled by default. Keeping BOM active ensures Bengali names, Arabic text, currency symbols, and accented characters open cleanly in Excel without garbled encoding artifacts.',
    ],
  },
  {
    heading: 'Example: Converting an E-Commerce API JSON Payload to CSV',
    paragraphs: [
      'Suppose an order export contains two items where the second order includes a Bengali delivery note with an embedded comma and a nested shipping city: [{"orderId":"ORD-101","customer":{"name":"Rafi","city":"Dhaka"},"total":1450,"note":"Call before delivery, urgent"},{"orderId":"ORD-102","customer":{"name":"তাসনিম"},"total":890,"tags":["express","fragile"]}].',
      'With nested flattening active, the converter produces headers orderId, customer.name, customer.city, total, note, and tags. Order ORD-101 gets quoted around "Call before delivery, urgent" while order ORD-102 leaves customer.city and note cleanly empty and preserves তাসনিম intact.',
    ],
  },
  {
    heading: 'Spreadsheet Formula Injection Protection Explained',
    paragraphs: [
      'When untrusted user input such as support tickets, registration forms, or order comments is exported directly into CSV, strings beginning with =, +, -, @, tab, or carriage return can be evaluated as formulas or external DDE commands when opened in desktop spreadsheet software. Leaving Formula Injection Protection enabled inspects every string value and safely prepends an apostrophe before leading formula trigger characters so spreadsheets treat those cells strictly as plain text.',
      'Numeric JSON numbers (such as -42 or 3.14) retain their native numeric representation while dangerous string expressions like "=CMD()" or "+SUM(A1:A5)" are neutralized transparently, and the summary bar reports the exact count of guarded cells.',
    ],
  },
  {
    heading: 'Troubleshooting JSON Parsing and Formatting Errors',
    paragraphs: [
      'If conversion stops with an invalid JSON syntax message, check the reported line and column numbers for common mistakes such as trailing commas after the final array item, single-quoted keys instead of double quotes, JavaScript comments, or truncated copy-paste selections. Note also that our tool focuses purely on standard strict JSON syntax via native JSON.parse() rather than relaxed JavaScript object literals.',
    ],
    list: [
      'Trailing comma error: Remove the comma after the last property in an object or final element in an array.',
      'Single-quote syntax error: Replace single quotes around property names and string values with standard double quotes (").',
      'Empty output error: Arrays like [] or objects like {} have zero fields to populate columns; add at least one record with keys.',
      'Columns separated incorrectly in European Excel: Switch the delimiter setting from Comma (,) to Semicolon (;).',
    ],
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Paste JSON Text or Drop a .json File',
    body: 'Paste API responses, JSON arrays, or objects directly into the editor, load the built-in sample, or upload a local .json file up to 10 MB.',
  },
  {
    step: 2,
    title: 'Choose Flattening, Delimiter & Safety Rules',
    body: 'Toggle nested dot-notation flattening, select Comma, Semicolon, or Tab separation, and verify UTF-8 BOM and formula-injection protection.',
  },
  {
    step: 3,
    title: 'Preview Table & Export Clean CSV',
    body: 'Click Convert JSON to CSV, inspect the rendered preview grid and column stats, then copy the CSV text or download a .csv file.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'API Response & Webhook Inspection',
    body: 'Turn REST or GraphQL JSON arrays into structured spreadsheet columns for rapid filtering and bug triage without writing throwaway scripts.',
  },
  {
    title: 'Database & Analytics Exports',
    body: 'Convert MongoDB, Firebase, or PostgreSQL JSON documents into normalized CSV tables ready for Excel, Google Sheets, or BI tools.',
  },
  {
    title: 'Localization & Multilingual Datasets',
    body: 'Export UTF-8 JSON records containing Bengali, Arabic, or multi-script labels with optional BOM headers so Excel renders every glyph cleanly.',
  },
  {
    title: 'Compliance-Sensitive Internal Logs',
    body: 'Process confidential financial, HR, or user support JSON files entirely in local browser memory with zero outbound transmission.',
  },
] as const;

export const SUPPORTED_FORMATS = [
  {
    name: 'Array of JSON Objects',
    mime: 'application/json',
    handling: 'Automatic column union + optional dot-notation flattening',
    note: 'Standard format for API lists and database exports; missing keys become empty cells.',
  },
  {
    name: 'Single JSON Object',
    mime: 'application/json',
    handling: 'Single-row CSV with object keys as headers',
    note: 'Useful for configuration snapshots, user profiles, or single API responses.',
  },
  {
    name: 'Array of Arrays / Primitives',
    mime: 'application/json',
    handling: 'Auto-generated column_1..N or value header',
    note: 'Converts matrix arrays or scalar string/number lists cleanly into CSV rows.',
  },
  {
    name: 'CSV Output (RFC 4180)',
    mime: 'text/csv;charset=utf-8',
    handling: 'Comma, semicolon, or tab delimited with CRLF line endings',
    note: 'Optional UTF-8 BOM header and strict quote/newline escaping included.',
  },
] as const;

export const PRIVACY = {
  heading: 'Local Browser Privacy & Zero Server Uploads',
  paragraphs: [
    'JSON exports frequently contain customer emails, order totals, internal tokens, or personal records that should never be uploaded to unknown third-party web tools. AHADEX JSON to CSV Converter parses, flattens, and formats your data strictly inside browser memory using standard JavaScript.',
    'Zero bytes of your JSON input or generated CSV output are uploaded, logged, or persisted on remote servers. Clearing the workspace or closing your browser tab removes all pasted and uploaded data immediately.',
  ],
} as const;

export const LIMITATIONS = {
  heading: 'Honest Limitations & Resource Safeguards',
  list: [
    'Maximum JSON input size is 10 MB (up to 10,000,000 characters), capped at 50,000 rows, 500 unique columns, and 32 nesting levels so your browser tab stays responsive.',
    'Only valid standard JSON is accepted; NDJSON (newline-delimited JSON without wrapping array brackets), JSON5 trailing commas, and JavaScript comments must be formatted as valid JSON first.',
    'The interactive table preview renders the first 100 rows for smooth scrolling, while the downloaded CSV file and copy output always include the complete converted dataset.',
    'Extremely huge 100 MB+ server dumps exceed browser tab RAM and are better processed via local command-line utilities such as jq or Python scripts.',
  ],
} as const;

export const FAQ: readonly FAQItem[] = [
  {
    question: 'Is my JSON data uploaded to a server when converting to CSV?',
    answer:
      'No. All JSON parsing, object flattening, CSV escaping, and file download generation happen exclusively inside your browser memory using JavaScript. Zero JSON bytes leave your device.',
  },
  {
    question: 'How does nested JSON flattening work?',
    answer:
      'When Flatten Nested Objects is enabled, nested keys are joined with dots (for example, address.city or meta.createdAt) into separate CSV columns. If disabled, nested objects stay serialized as JSON text inside a single column.',
  },
  {
    question: 'What happens if some JSON objects are missing certain properties?',
    answer:
      'The converter inspects every object in the array to collect all unique keys in order. If an individual object omits a property, that cell is exported cleanly as an empty value without shifting subsequent columns.',
  },
  {
    question: 'Does the converter handle commas, quotes, and multi-line text inside values?',
    answer:
      'Yes. Following RFC 4180, any value containing the active delimiter, double quotes, or CR/LF newlines is automatically wrapped in double quotes, with interior quotes escaped as doubled pairs ("").',
  },
  {
    question: 'Does it preserve Bengali and other Unicode characters properly in Excel?',
    answer:
      'Yes. All Unicode scripts including Bengali (বাংলা) and Arabic (العربية) are preserved natively, and keeping "Include UTF-8 BOM" checked adds a Byte Order Mark so Microsoft Excel displays non-ASCII text accurately.',
  },
  {
    question: 'What is CSV formula injection protection and why is it enabled by default?',
    answer:
      "Spreadsheet programs can execute cells starting with =, +, -, @, tab, or carriage return as formulas. Enabling formula protection prefixes untrusted string values starting with those characters using a leading apostrophe (') so they remain plain text.",
  },
  {
    question: 'Can I upload a .json file instead of pasting text?',
    answer:
      'Yes. Drag and drop any valid .json file up to 10 MB into the dropzone or click to browse. Its contents load straight into the local converter without any server upload.',
  },
  {
    question: 'Why did empty brackets [] or {} show an error?',
    answer:
      'An empty array ([]) has zero rows and an empty object ({}) has zero keys, so no meaningful CSV columns can be generated. Add at least one object or element and run Convert again.',
  },
  {
    question: 'How can I open the CSV correctly if my local Excel uses semicolons?',
    answer:
      'Choose Semicolon (;) in the Delimiter selector before converting. Regional Excel installations in several European and Latin American locales use semicolons as the default list separator.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'Favicon Generator', path: '/favicon-generator/' },
  { label: 'Image Metadata Remover', path: '/image-metadata-remover/' },
  { label: 'CV Maker', path: '/cv-maker/' },
  { label: 'Privacy Policy', path: '/privacy-policy/' },
] as const;

export const REFERENCES = [
  {
    label: 'IETF RFC 4180 – Common Format and MIME Type for CSV Files',
    url: 'https://datatracker.ietf.org/doc/html/rfc4180',
    note: 'Authoritative specification defining CSV quoting, escaped quotes, and CRLF records.',
  },
  {
    label: 'OWASP CSV Injection (Formula Injection) Defense Guidance',
    url: 'https://owasp.org/www-community/attacks/CSV_Injection',
    note: 'Security guidance on neutralizing leading =, +, -, @, tab, and CR characters in CSV cells.',
  },
  {
    label: 'IETF RFC 8259 – The JavaScript Object Notation (JSON) Data Interchange Format',
    url: 'https://datatracker.ietf.org/doc/html/rfc8259',
    note: 'Standard specification governing strict JSON syntax and UTF-8 interchange.',
  },
] as const;
