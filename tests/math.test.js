import assert from 'node:assert/strict';
import { test } from 'node:test';
import { identityMatrix, isScalingMatrix, realEigenvectors } from '../scripts/math.js';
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

// Eigenvector cases: pairs of [matrix, expected number of real eigenvectors]
/** @type {[number[][], number][]} */
const eigenvectorCases = [
  [[[2, 1], [1, 2]], 2],      // two lines, along (1, 1) and (1, -1)
  [[[2, 0], [0, 1]], 2],      // stretch x only, the two axes
  [[[0, 1], [1, 0]], 2],      // swap x and y
  [[[1, 1], [1, 1]], 2],      // squash onto the line y = x
  [[[1, 1], [0, 1]], 1],      // shear, only the x axis
  [[[0, -1], [1, 0]], 0]      // rotation by 90 degrees, no real eigenvectors
];

// Tests ---------------------------------------------------------------------

for (const matrix of scalingMatrices) {
  test('isScalingMatrix accepts ' + JSON.stringify(matrix), () => {
    assert.equal(isScalingMatrix(math.matrix(matrix)), true);
  });
}

for (const matrix of otherMatrices) {
  test('isScalingMatrix rejects ' + JSON.stringify(matrix), () => {
    assert.equal(isScalingMatrix(math.matrix(matrix)), false);
  });
}

for (const [matrix, expectedCount] of eigenvectorCases) {
  test('realEigenvectors finds ' + expectedCount + ' for ' + JSON.stringify(matrix), () => {
    const result = realEigenvectors(math.matrix(matrix));
    assert.equal(result.length, expectedCount);

    for (const { value, vector } of result) {
      // an eigenvector only gets stretched: matrix times vector equals value times vector
      const stretched = math.multiply(math.matrix(matrix), vector);   // <-- here
      const expected = math.multiply(value, vector);
      const leftover = /** @type {number} */ (math.norm(math.subtract(stretched, expected)));
      assert.ok(leftover < ZERO_TOLERANCE);

      // every eigenvector has length 1
      const length = /** @type {number} */ (math.norm(vector));
      assert.ok(math.abs(length - 1) < ZERO_TOLERANCE);
    }
  });
}
