/** @import { Matrix } from 'mathjs' */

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

export { identityMatrix, realEigenvectors };
