import { activeInputMatrixIndex, inputMatrices } from '../global_state.js';
import { identityMatrix, lerp } from '../math.js';
import { renderGrid, setGridBasisMatrix } from './grid.js';

// Constants

const SECONDS_PER_TRANSFORMATION = 1.5;


// State

/**
 * The ID of the next requested animation frame, or null if the animation is not currently playing.
 * Used for canceling the animation.
 * @type {number | null}
 */
let animationRequestID = null;

/**
 * The time that the animation started, or null if the animation is not currently playing.
 * @type {DOMHighResTimeStamp | null}
 */
let startTime = null;


// Setters

function resetState() {
  animationRequestID = null;
  startTime = null;
}


// Animation

/**
 * Start an animation.
 */
function startAnimation() {
  animationRequestID = window.requestAnimationFrame(animate);
}

/**
 * Stop the active animation.
 */
function stopAnimation() {
  if (animationRequestID !== null) {
    window.cancelAnimationFrame(animationRequestID);
  }

  resetState();

  setGridBasisMatrix(inputMatrices[activeInputMatrixIndex]);
  renderGrid();
}

/**
 * Draw the next frame of the animation. Called exlusively via `window.requestAnimationFrame`.
 * @param {DOMHighResTimeStamp} timestamp The current time.
 */
function animate(timestamp) {
  // If the animation just started, set the start time to the current time.
  if (startTime === null) {
    startTime = timestamp;
  }

  // The elapsed time since the start of the animation.
  const elapsedTime = timestamp - startTime;

  // The progress through the animation. On the interval [0, 2.999]:
  // - [0, 1): The first transformation.
  // - [1, 2): The second transformation.
  // - [2, 2.999]: The third transformation.
  const t = math.min(elapsedTime / (SECONDS_PER_TRANSFORMATION * 1000), 2.999);

  // The index of the input matrix that is currently being animated.
  const n = math.floor(t);

  // The progress through the current transformation. On the interval [0, 1).
  const p = t - n;

  // The start position of the current linear interpolation.
  // Calculated by multiplying all previously animated matrices together.
  let previousMatrix = identityMatrix();
  for (let i = 0; i < n; i++) {
    previousMatrix = math.multiply(inputMatrices[i], previousMatrix);
  }

  // The end position of the current linear interpolation.
  const nextMatrix = math.multiply(inputMatrices[n], previousMatrix);

  // The values in the linear interpolation between the previous and next matrices.
  const a = lerp(previousMatrix.get([0, 0]), nextMatrix.get([0, 0]), p);
  const b = lerp(previousMatrix.get([0, 1]), nextMatrix.get([0, 1]), p);
  const c = lerp(previousMatrix.get([1, 0]), nextMatrix.get([1, 0]), p);
  const d = lerp(previousMatrix.get([1, 1]), nextMatrix.get([1, 1]), p);

  // Render the linearly interpolated matrix.
  setGridBasisMatrix(math.matrix([
    [a, b],
    [c, d]
  ]));
  renderGrid();

  // If the animation is not finished, queue the next frame.
  if (t < 2.999) {
    animationRequestID = window.requestAnimationFrame(animate);
  }
  // If the animation is finished, don't queue another frame, but leave the grid on the final frame
  // of the animation. The grid doesn't update again until the animation is stopped by the user.
  else {
    resetState();
  }
}


export { startAnimation, stopAnimation };
