import assert from 'node:assert/strict';
import { test } from 'node:test';
import { identityMatrix, isScalingMatrix, realEigenvectors, clamp, roundToDecimals, snapToInterval } from '../scripts/math.js';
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

// Clamp cases: pairs of [value, expected] when we clamp to [-5, 5]
/** @type {[number, number][]} */
const clampCases = [
  [2, 2],          // already inside, so nothing happens
  [0, 0],          // the origin stays put too
  [7, 5],          // too big, gets pulled down to the top
  [-8.5, -5],      // too small, gets pulled up to the bottom
  [5, 5],          // right on the top edge
  [-5, -5]         // right on the bottom edge
];

// Rounding cases: pairs of [value, expected] when we round to 3 decimal places
/** @type {[number, number][]} */
const roundCases = [
  [3.321696065013248, 3.322],   // a messy value like the ones dragging gives us
  [-1.2344, -1.234],            // negatives round too
  [2.3, 2.3],                   // 2.3 * 1000 isn't exact, but we still get 2.3 back
  [-4.9996, -5],                // close enough to roll over to a whole number
  [0.0004, 0],                  // tiny stuff rounds away to 0
  [2, 2]                        // nothing to round
];

// Snap cases: pairs of [value, expected] when we snap to the nearest 0.5
/** @type {[number, number][]} */
const snapCases = [
  [1.2, 1],        // closer to 1 than 1.5
  [1.3, 1.5],      // closer to 1.5 than 1
  [-1.3, -1.5],    // same thing on the negative side
  [0.74, 0.5],     // just under the halfway point to 1
  [4.76, 5],       // snaps right onto the edge of the grid
  [3, 3],          // already on a snap point
  [2.25, 2.5],     // exactly halfway rounds up
  [-2.25, -2]      // halfway also rounds up here, toward +infinity, so not -2.5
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

for (const [value, expected] of clampCases) {
  test('clamp moves ' + value + ' to ' + expected, () => {
    assert.equal(clamp(value, -5, 5), expected);
  });
}

for (const [value, expected] of roundCases) {
  test('roundToDecimals rounds ' + value + ' to ' + expected, () => {
    assert.equal(roundToDecimals(value, 3), expected);
  });
}

for (const [value, expected] of snapCases) {
  test('snapToInterval snaps ' + value + ' to ' + expected, () => {
    assert.equal(snapToInterval(value, 0.5), expected);
  });
}

// multiplying by 0.1 would give 0.30000000000000004 here, which is why snapToInterval divides
test('snapToInterval stays clean with an interval of 0.1', () => {
  assert.equal(snapToInterval(0.3, 0.1), 0.3);
});

// the same order onGridPointermove uses: snap, then round, then clamp
test('snapping near the edge still lands on exactly 5', () => {
  const snapped = snapToInterval(4.9, 0.5);
  assert.equal(clamp(roundToDecimals(snapped, 3), -5, 5), 5);
});
