const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

const importScript = import(`file://${path.resolve('scripts/import-drop-records.mjs')}`);

test('parseMoney reads numbers and currency-formatted strings, rejecting junk', async () => {
  const { parseMoney } = await importScript;
  assert.equal(parseMoney(42), 42);
  assert.equal(parseMoney('$1,234.50'), 1234.5);
  assert.equal(parseMoney('-20'), -20);
  assert.equal(parseMoney('N/A'), undefined);
  assert.equal(parseMoney(''), undefined);
  assert.equal(parseMoney(undefined), undefined);
});

test('parseYesNo only recognizes literal yes/no, case- and whitespace-insensitive', async () => {
  const { parseYesNo } = await importScript;
  assert.equal(parseYesNo('Yes'), true);
  assert.equal(parseYesNo('  no  '), false);
  assert.equal(parseYesNo('maybe'), undefined);
  assert.equal(parseYesNo(''), undefined);
  assert.equal(parseYesNo(5), undefined);
});

test('parseInBank treats stray non-yes/no text as a note, not as "no"', async () => {
  const { parseInBank } = await importScript;
  assert.deepEqual(parseInBank('Yes'), { inBank: true });
  assert.deepEqual(parseInBank('In bank'), { inBank: true });
  assert.deepEqual(parseInBank('No'), { inBank: false });
  assert.deepEqual(parseInBank('Free stickers throw in'), { inBank: true, extraNote: 'Free stickers throw in' });
  assert.deepEqual(parseInBank(''), { inBank: undefined });
  assert.deepEqual(parseInBank(undefined), { inBank: undefined });
});

test('parseDate normalizes Date objects, ISO strings, and M/D/YY(YY) strings to YYYY-MM-DD', async () => {
  const { parseDate } = await importScript;
  assert.equal(parseDate(new Date('2026-03-05T00:00:00Z')), '2026-03-05');
  assert.equal(parseDate('2026-03-05T12:00:00'), '2026-03-05');
  assert.equal(parseDate('3/5/26'), '2026-03-05');
  assert.equal(parseDate('3/5/2026'), '2026-03-05');
  assert.equal(parseDate('not a date'), undefined);
  assert.equal(parseDate(undefined), undefined);
});

test('cellValue unwraps formula results and rich text, and gives up cleanly on unresolved formulas', async () => {
  const { cellValue } = await importScript;
  const date = new Date('2026-01-01');
  assert.equal(cellValue({ value: date }), date);
  assert.equal(cellValue({ value: 'plain' }), 'plain');
  assert.equal(cellValue({ value: { result: 42 } }), 42);
  assert.equal(cellValue({ value: { richText: [{ text: 'a' }, { text: 'b' }] } }), 'ab');
  assert.equal(cellValue({ value: { text: 'link text', hyperlink: 'https://x' } }), 'link text');
  assert.equal(cellValue({ value: { formula: '=A1', sharedFormula: true } }), null);
});
