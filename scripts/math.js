/** @import { Matrix } from 'mathjs' */

/**
 * Returns the identity matrix. Made into its own function for the type cast.
 * @returns {Matrix} The 2x2 identity matrix.
 */
function identityMatrix() {
  return /** @type {Matrix} */ (math.identity(2));
}

export { identityMatrix };
