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
 * eigenvector.
 */
function realEigenvectors(matrix) {
  // destructuring what math.eigs returns by using the property name
  // JS HACK ALERT!
  const { eigenvectors } = math.eigs(matrix);
  const result = [];

  for (const { value, vector } of eigenvectors) {
    // complex eigenvalues have no eigenvector to draw on our real grid
    if (typeof value !== 'number') {
      continue;
    }
    // JSDoc cast that says "this is going to be a Matrix".
    // math.eigs can give me a Matrix or a plain array. So this makes it
    // so that my function returns what it promises. Matrix in and Matrix out.
    result.push({ value: value, vector: /** @type {Matrix} */ (vector)});
  }

  return result;
}

export { identityMatrix, realEigenvectors };
