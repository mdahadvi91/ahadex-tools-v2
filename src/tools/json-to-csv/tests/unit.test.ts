import { describe, expect, it } from 'vitest';
import { convertJsonToCsv, convertJsonToCsvAsync } from '../engine';
import { manifest } from '../manifest';
import { buildSchema } from '../schema';
import { JsonCsvEngineError } from '../types';

describe('JSON to CSV Converter Engine', () => {
  it('converts a standard array of objects with headers and CRLF records', () => {
    const input = JSON.stringify([
      { id: 1, name: 'Rafi', active: true },
      { id: 2, name: 'Nadia', active: false },
    ]);

    const res = convertJsonToCsv(input, { includeBom: false });
    expect(res.headers).toEqual(['id', 'name', 'active']);
    expect(res.stats.rowCount).toBe(2);
    expect(res.stats.columnCount).toBe(3);
    expect(res.csv).toBe('id,name,active\r\n1,Rafi,true\r\n2,Nadia,false');
  });

  it('flattens nested objects with dot notation and fills missing properties with empty cells', () => {
    const input = JSON.stringify([
      { id: 101, user: { name: 'Rafi', address: { city: 'Dhaka', zip: '1207' } } },
      { id: 102, user: { name: 'Tania' }, note: 'VIP' },
    ]);

    const res = convertJsonToCsv(input, { includeBom: false, flattenNested: true });
    expect(res.headers).toEqual([
      'id',
      'user.name',
      'user.address.city',
      'user.address.zip',
      'note',
    ]);
    expect(res.csv).toBe(
      [
        'id,user.name,user.address.city,user.address.zip,note',
        '101,Rafi,Dhaka,1207,',
        '102,Tania,,,VIP',
      ].join('\r\n'),
    );
  });

  it('keeps nested objects serialized cleanly when flattenNested is false', () => {
    const input = JSON.stringify([{ id: 1, user: { name: 'Ahad', role: 'Admin' } }]);
    const res = convertJsonToCsv(input, { includeBom: false, flattenNested: false });
    expect(res.headers).toEqual(['id', 'user']);
    expect(res.csv).toBe('id,user\r\n1,"{""name"":""Ahad"",""role"":""Admin""}"');
  });

  it('escapes commas, double quotes, and CR/LF newlines per RFC 4180', () => {
    const input = JSON.stringify([
      {
        title: 'Book, Vol. "1"',
        notes: 'Line one\nLine two\r\nLine three',
      },
    ]);

    const res = convertJsonToCsv(input, { includeBom: false });
    expect(res.csv).toBe('title,notes\r\n"Book, Vol. ""1""","Line one\nLine two\r\nLine three"');
  });

  it('preserves Bengali and Unicode characters cleanly with optional UTF-8 BOM', () => {
    const input = JSON.stringify([
      { name: 'তাসনিম জাহান', city: 'ঢাকা', tag: 'বাংলা-১' },
      { name: 'أحمد', city: 'القاهرة', tag: '🚀' },
    ]);

    const withBom = convertJsonToCsv(input, { includeBom: true });
    expect(withBom.csv.startsWith('\uFEFF')).toBe(true);
    expect(withBom.csv).toContain('তাসনিম জাহান,ঢাকা,বাংলা-১');
    expect(withBom.csv).toContain('أحمد,القاهرة,🚀');
  });

  it('supports single JSON objects, matrix arrays, primitive arrays, semicolons, tabs, and headerless export', () => {
    const singleObj = convertJsonToCsv(JSON.stringify({ site: 'ahadex.online', tls: true }), {
      includeBom: false,
      delimiter: ';',
    });
    expect(singleObj.csv).toBe('site;tls\r\nahadex.online;true');

    const matrix = convertJsonToCsv(
      JSON.stringify([
        ['a', 'b'],
        ['c', 'd'],
      ]),
      { includeBom: false, includeHeaders: false, delimiter: '\t' },
    );
    expect(matrix.csv).toBe('a\tb\r\nc\td');

    const joinedArrays = convertJsonToCsv(
      JSON.stringify([{ id: 1, tags: ['one', 'two', 'three'] }]),
      { includeBom: false, arrayMode: 'join' },
    );
    expect(joinedArrays.csv).toBe('id,tags\r\n1,one; two; three');
  });

  it('rejects empty inputs, invalid JSON syntax, and empty arrays/objects with explicit codes', () => {
    expect(() => convertJsonToCsv('')).toThrowError(JsonCsvEngineError);
    expect(() => convertJsonToCsv('   \n ')).toThrowError(JsonCsvEngineError);
    expect(() => convertJsonToCsv('[]')).toThrowError(JsonCsvEngineError);
    expect(() => convertJsonToCsv('{}')).toThrowError(JsonCsvEngineError);
    expect(() => convertJsonToCsv('"just a string"')).toThrowError(JsonCsvEngineError);

    try {
      convertJsonToCsv('[{"a": 1,}]');
    } catch (err) {
      expect(err).toBeInstanceOf(JsonCsvEngineError);
      expect((err as JsonCsvEngineError).code).toBe('INVALID_JSON');
      expect((err as JsonCsvEngineError).line).toBe(1);
    }
  });

  it('supports async conversion with progress callbacks', async () => {
    const progressValues: number[] = [];
    const payload = JSON.stringify(
      Array.from({ length: 150 }, (_, i) => ({ idx: i + 1, label: `Row ${i + 1}` })),
    );
    const res = await convertJsonToCsvAsync(payload, { includeBom: false }, (p) =>
      progressValues.push(p),
    );
    expect(res.stats.rowCount).toBe(150);
    expect(res.previewRows.length).toBe(100);
    expect(res.stats.truncatedPreview).toBe(true);
    expect(progressValues.at(-1)).toBe(100);
  });

  it('exposes valid manifest and localized schema output', () => {
    expect(manifest.slug).toBe('json-to-csv');
    expect(manifest.path).toBe('/json-to-csv/');
    const schema = buildSchema('https://ahadex.online', 'bn');
    expect(schema['@graph'].length).toBe(4);
  });
});
