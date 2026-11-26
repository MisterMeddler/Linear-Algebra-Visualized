/** @import { Matrix } from 'mathjs' */

import { ZERO_TOLERANCE } from './constants.js';

/**
 * Returns the identity matrix. Made into its own function for the type cast.
 * @returns {Matrix} The 2x2 identity matrix.
 */
function identityMatrix() {
  return /** @type {Matrix} */ (math.identity(2));
}

/**
 * Find the real eigenvalues and eigenvectors of a 2x2 matrix.
 * @param {Matrix} matrix A 2x2 matrix.
 * @returns {{ value: number, vector: Matrix }[]} One entry for each real
 * eigenvector, scaled to length 1.
 */
function realEigenvectors(matrix) {
  // destructuring what math.eigs returns by using the property name
  // pull the eigenvectors list out of the object that math.eigs returns
  const { eigenvectors } = math.eigs(matrix);
  const result = [];

  // each entry holds one eigenvalue and its eigenvector
  for (const { value, vector } of eigenvectors) {
    // complex eigenvalues have no eigenvector to draw on our real grid
    if (typeof value !== 'number') {
      continue;
    }

    // scale the vector to length 1 by dividing by its length, 
    // so every eigenvector can be drawn the same way on the grid
    // casts: norm of a vector is always a plain number here, and dividing a Matrix gives a Matrix
    const length = /** @type {number} */ (math.norm(vector));
    const unitVector = /** @type {Matrix} */ (math.divide(vector, length));
    result.push({ value: value, vector: unitVector });
  }

  return result;
}

/**
 * Check whether a given 2x2 matrix only scales, such as the identity matrix.
 * If it does that means every vector is an eigenvector.
 * @param {Matrix} matrix A 2x2 matrix.
 * @returns {boolean} True if every vector is an eigenvector.
 */
function isScalingMatrix(matrix) {
  // the entries of the matrix [[a, b], [c, d]]
  const a = matrix.get([0, 0]);
  const b = matrix.get([0, 1]);
  const c = matrix.get([1, 0]);
  const d = matrix.get([1, 1]);

  // a scaling matrix looks like [[a, 0], [0, d]] where a = d.
  const bIsZero = math.abs(b) < ZERO_TOLERANCE;
  const cIsZero = math.abs(c) < ZERO_TOLERANCE;
  const aEqualsD = math.abs(a - d) < ZERO_TOLERANCE;

  return (bIsZero && cIsZero && aEqualsD);
}

/**
 * The linear interpolation between `a` and `b` at time `t`.
 * @param {number} a The starting value at `t == 0`.
 * @param {number} b The ending value at `t == 1`.
 * @param {number} t The progress between `a` and `b`. On the interval [0, 1].
 */
function lerp(a, b, t) {
  // The starting value `a` plus the necessary travel distance `b - a` times the progress along that
  // distance, `t`.
  return a + (b - a) * t;
}

export { identityMatrix, realEigenvectors, isScalingMatrix, lerp };
