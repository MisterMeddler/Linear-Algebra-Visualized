import assert from 'node:assert/strict';
import { test } from 'node:test';
import parseEntry from '../scripts/validation.js'

test('temp validation test', () => {
    assert.strictEqual(parseEntry('what').value, null);
})