import assert from 'node:assert/strict';
import { test } from 'node:test';
import { identityMatrix, isScalingMatrix } from '../scripts/math.js';
import { ZERO_TOLERANCE } from '../scripts/constants.js';

test('identityMatrix returns the 2x2 identity matrix', () => { 
  assert.deepEqual(identityMatrix().toArray(), [[1,0],[0,1]]); 
});

// Test cases ----------------------------------------------------------------

// array of arrays made up of arrays (list of matrices)
/** @type {number[][][]} */
const scalingMatrices = [
  [[1, 0], [0, 1]],       // identity matrix
  [[2, 0], [0, 2]],       // scale by 2
  [[-3, 0], [0, -3]],     // scale by -3, which also flips
  [[0, 0], [0, 0]],       // the zero matrix, squash everything to origin
  [[1, ZERO_TOLERANCE / 2], [0, 1]]   // ZERO_TOLERANCE check, should resolve to 0
];

// Other matrices: do something more than scale
/** @type {number[][][]} */
const otherMatrices = [
  [[2, 0], [0, 1]],       // stretch x only
  [[1, 1], [0, 1]],       // shear
  [[0, -1], [1, 0]],      // rotation by 90 degrees
  [[0, 1], [1, 0]],       // swap x and y
  [[1, 1], [1, 1]],        // squash onto the line y = x
  [[1, ZERO_TOLERANCE * 2], [0, 1]]   // ZERO_TOLERANCE check, should resolve to more than 0
];

// Tests ---------------------------------------------------------------------

for (const matrix of scalingMatrices) {
  test('isScalingMatrix accepts' + JSON.stringify(matrix), () => {
    assert.equal(isScalingMatrix(math.matrix(matrix)), true);
  });
}

for (const matrix of otherMatrices) {
  test('isScalingMatrix rejects' + JSON.stringify(matrix), () => {
    assert.equal(isScalingMatrix(math.matrix(matrix)), false);
  });
}
