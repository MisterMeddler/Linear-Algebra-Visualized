import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseEntry } from '../scripts/validation.js';
import { MAX_INPUT_VALUE, MIN_INPUT_VALUE } from '../scripts/constants.js';

// Test cases --------------------------------------------------------

// Valid entries: pairs of [entry, expected value]
/** @type {[string, number][]} */
const validEntries = [
  ['0', 0],                              // zero
  ['3', 3],                              // positive integer
  ['-3', -3],                            // negative integer
  ['3.0', 3.0],                          // positive decimal
  ['-3.0', -3.0],                        // negative decimal
  ['0.3', 0.3],                          // decimal between 0 and 1
  ['-0.3', -0.3],                        // decimal between -1 and 0
  ['.3', 0.3],                           // no leading zero
  ['-.3', -0.3],                         // no leading zero, negative
  ['3.', 3],                             // trailing decimal point
  [MAX_INPUT_VALUE.toString(), MAX_INPUT_VALUE],     // top of the range
  [MIN_INPUT_VALUE.toString(), MIN_INPUT_VALUE]      // bottom of the range
];

// Invalid entries: blank, not a number, or a number format we don't accept
/** @type {string[]} */
const invalidEntries = [
  '',             // empty
  '   ',          // only spaces
  'abc',          // letters
  '2.0abc',       // number followed by letters
  'abc2.0',       // letters followed by a number
  '-',            // minus sign alone
  '.',            // decimal point alone
  '-.',           // minus sign and decimal point, no digits
  '.-',           // minus sign in the wrong place, no digits
  '--9',          // two minus signs
  '9-',           // minus sign after the number
  '1e5',          // scientific notation
  '0x10',         // hexadecimal
  'Infinity',     // text that Number() turns into Infinity
  'NaN',          // text that Number() turns into NaN
  '1.2.3',        // two decimal points
  '+5',           // plus sign
  '1,000,000',    // commas
  '9 9'           // space inside the number
];

// Out-of-range entries: valid numbers just outside [MIN_INPUT_VALUE, MAX_INPUT_VALUE]
/** @type {string[]} */
const outOfRangeEntries = [
  (MAX_INPUT_VALUE + 1).toString(),    // just above the range
  (MIN_INPUT_VALUE - 1).toString()     // just below the range
];

// Tests ---------------------------------------------------------------

for (const [entry, expected] of validEntries) {
  test('parseEntry accepts "' + entry + '"', () => {
    assert.deepEqual(parseEntry(entry), { value: expected, error: null });
  });
}

// the value should be null, and the error message should not be null
for (const entry of invalidEntries) {
  test('parseEntry rejects "' + entry + '"', () => {
    const result = parseEntry(entry);
    assert.equal(result.value, null);
    assert.notEqual(result.error, null);
  });
}

for (const entry of outOfRangeEntries) {
  test('parseEntry rejects "' + entry + '"', () => {
    const result = parseEntry(entry);
    assert.equal(result.value, null);
    assert.notEqual(result.error, null);
  });
}

// checks that trim() removes the spaces around an entry
test('parseEntry ignores surrounding spaces', () => {
  assert.equal(parseEntry('  3 ').value, 3);
});
