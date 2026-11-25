import { matrixInputElements } from '../../index.js';
import { inputMatrices } from '../global_state.js';

/**
 * Update the matrix input values based on the matrices saved in `inputMatrices`.
 */
function updateMatrixInputValues() {
  for (const [index, element] of matrixInputElements.entries()) {
    element.value = inputMatrices[math.floor(index / 4)].get(
      [math.floor(index % 4 / 2), index % 2]
    );
  }
}

export { updateMatrixInputValues };
