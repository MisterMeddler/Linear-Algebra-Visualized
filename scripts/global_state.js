import { identityMatrix } from './math.js';

/**
 * The three matrices that the user can interact with.
 */
const inputMatrices = Array.from({length: 3}, () => identityMatrix());

/**
 * The matrix that the user is actively interacting with. This matrix is shown on the grid.
 */
let activeInputMatrixIndex = 0;

/**
 * Selects which input matrix is shown on the grid.
 * @param {number} index The index of the matrix to show.
 */
function setActiveInputMatrixIndex(index) {
  if (!Number.isInteger(index) || index < 0 || index >= inputMatrices.length) {
    throw new RangeError(`Matrix index must be between 0 and ${inputMatrices.length - 1}.`);
  }

  activeInputMatrixIndex = index;
}

/**
 * Canvas animation setting
 */
const animationRunning = {
    currentlyAnimating: false
};

/**
 * Canvas grid display settings
 */
const displaySettings = {
  showDeterminant: false,
  showEigenvectors: false
};

/**
 * Grid input settings
 */
const inputSettings = {
  snapToGrid: false
};

export { inputMatrices, activeInputMatrixIndex, setActiveInputMatrixIndex, displaySettings, animationRunning, inputSettings };
