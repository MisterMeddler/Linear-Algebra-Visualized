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

export { inputMatrices, activeInputMatrixIndex, displaySettings, animationRunning };
