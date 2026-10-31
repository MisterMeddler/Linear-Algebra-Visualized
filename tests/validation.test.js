import assert from 'node:assert/strict';
import { test } from 'node:test';
import parseEntry from '../scripts/validation.js'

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
    ['9.', 9]
]

for (let [entry, expected] of validEntries) {
    test('parseEntry accepts "' + entry + '"', () => {
        assert.deepEqual(parseEntry(entry), {value: expected, error: null}); 
    })
}