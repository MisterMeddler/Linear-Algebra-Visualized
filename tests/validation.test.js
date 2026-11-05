import assert from 'node:assert/strict';
import { test } from 'node:test';
import parseEntry, { MAX_VALUE, MIN_VALUE } from '../scripts/validation.js';

// saving space by using pattern where (input, expected) is listed and used with for loop
// validEntries is an array of pairs [i,j] where i is the entry and j is expected
/** @type {[string, number][]} */
let validEntries = [
    ['0', 0],
    ['9', 9],
    ['-9', -9],
    ['9.0', 9.0],
    ['-9.0', -9.0],
    ['0.9', 0.9],
    ['-0.9', -0.9],
    ['.9', 0.9],
    ['-.9', -0.9],
    ['9.', 9],
    [MAX_VALUE.toString(), MAX_VALUE],
    [MIN_VALUE.toString(), MIN_VALUE]
];

for (let [entry, expected] of validEntries) {
    test('parseEntry accepts "' + entry + '"', () => {
        assert.deepEqual(parseEntry(entry), {value: expected, error: null}); 
    });
}

/** @type {string[]} */
let invalidEntries = [
    '',
    '   ',
    'abc',
    '2.0abc',
    'abc2.0',
    '-',
    '.',
    '-.',
    '.-',
    '--9',
    '9-',
    '1e5',
    '0x10',
    'Infinity',
    'NaN',
    '1.2.3',
    '+5',
    '1,000,000',
    '9 9'
];

// saying that the value returned should be null, and error message should NOT be blank
for (let entry of invalidEntries) {
    test('parseEntry rejects "' + entry + '"', () => {
        let result = parseEntry(entry);
        assert.equal(result.value, null);
        assert.notEqual(result.error, null);
    });
}

// test to see if trim() is working
test('parseEntry ignores surrounding spaces', () => {
    assert.equal(parseEntry('  9 ').value, 9);
});

// update below test according to decided range
/** @type {string[]} */
let outOfRangeEntires = [(MAX_VALUE + 1).toString(), (MIN_VALUE - 1).toString()];
for (let entry of outOfRangeEntires) {
    test('parseEntry rejects "' + entry + '"', () => {
        let result = parseEntry(entry);
        assert.equal(result.value, null);
        assert.notEqual(result.error, null);
    });
}
