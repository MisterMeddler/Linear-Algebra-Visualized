import { activeInputMatrixIndex, inputMatrices } from '../global_state.js';
import { identityMatrix, lerp } from '../math.js';
import { animationProgress } from '../../index.js';
import { createAnimationZoom } from './animation-zoom.js';
import { getAnimationStage } from './animation-timeline.js';
import { renderGrid, setGridBasisMatrix, setGridLineColor, setGridScale } from './grid.js';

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

let animationZoom = createAnimationZoom();
let settlingGap = null;

// Setters

function resetState() {
  animationRequestID = null;
  startTime = null;
  animationZoom = createAnimationZoom();
  settlingGap = null;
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

  animationProgress.value = 0;
  setGridScale(1);
  setGridLineColor(null);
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

  // which matrix is moving, how far along it is, and the mixed line color
  const { n, p, color, progress } = getAnimationStage(elapsedTime, inputMatrices.length);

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

  const basisMatrix = math.matrix([
    [a, b],
    [c, d]
  ]);
  const zoom = animationZoom.update(basisMatrix, timestamp);
  if (progress < 1) {
    animationProgress.value = 0.9 * progress;
  } else if (zoom.settled) {
    animationProgress.value = 1;
  } else {
    // Save the last bit of progress for the zoom settling
    const gap = zoom.target - zoom.scale;
    settlingGap ??= gap;
    animationProgress.value = 0.9 + 0.1 * (1 - gap / settlingGap);
  }
  setGridBasisMatrix(basisMatrix);
  setGridScale(zoom.scale);
  setGridLineColor(color);
  renderGrid();

  // Let the zoom settle after the transformations finish
  if (progress < 1 || !zoom.settled) {
    animationRequestID = window.requestAnimationFrame(animate);
  }
  // Keep the final frame visible until the user stops the animation
  else {
    resetState();
  }
}


export { startAnimation, stopAnimation };
