/**
 * Keyword map for JSON to CSV Converter.
 * Unique non-overlapping queries dedicated to JSON-to-CSV parsing, flattening, and export.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'json to csv converter',
  secondary: [
    'convert json to csv online',
    'json to csv parser',
    'flatten json to csv',
    'nested json to csv',
    'json file to csv',
    'json array to csv',
    'export json to excel csv',
    'free json to csv tool',
    'json to csv utf8',
  ],
  longTail: [
    'how to convert nested json to csv without uploading',
    'convert json to csv with commas and quotes escaped',
    'privacy safe json to csv converter in browser',
    'convert api json response to csv spreadsheet',
    'json to csv with formula injection protection',
    'convert unicode bengali json to excel csv',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
