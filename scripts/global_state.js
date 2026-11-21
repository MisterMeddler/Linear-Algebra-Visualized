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
 * Set the value of `activeInputMatrixIndex`.
 * @param {number} value The new value of `activeInputMatrixIndex`.
 */
function setActiveInputMatrixIndex(value) {
  activeInputMatrixIndex = value;
}


/**
 * Whether the animation is currently playing.
 */
let animationPlaying = false;

/**
 * Set the value of `animationPlaying`.
 * @param {boolean} value The new value of `animationPlaying`.
 */
function setAnimationPlaying(value) {
  animationPlaying = value;
}


/**
 * Canvas grid display settings
 */
const displaySettings = {
  showDeterminant: false,
  showEigenvectors: false
};


export {
  inputMatrices,
  activeInputMatrixIndex, setActiveInputMatrixIndex,
  animationPlaying, setAnimationPlaying,
  displaySettings
};
