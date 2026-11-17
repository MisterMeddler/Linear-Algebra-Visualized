import assert from 'assert';
import { test } from 'node:test';
import { renderGrid } from '../scripts/grid/render.js'

test('is renderGrid a function', () => {
    assert.strictEqual(typeof renderGrid, 'function');
});
