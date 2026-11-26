import { gridElement, inputErrorElement, matrixInputElements } from '../../index.js';
import { onAnimateButtonClick } from '../buttons.js';
import { inputMatrices, activeInputMatrixIndex, animationPlaying, snapToGrid } from '../global_state.js';
import { updateMatrixInputValues } from '../matrices/update.js';
import { getCanvasSize, getPixelsPerUnit } from './config.js';
import { renderGrid, setGridBasisMatrix } from './grid.js';
import { clamp, roundToDecimals, snapToInterval } from '../math.js';
import { MIN_INPUT_VALUE, MAX_INPUT_VALUE, DRAG_DECIMAL_PLACES, SNAP_INTERVAL } from '../constants.js';


// State

/**
 * The basis vector (matrix column) that the user is currently dragging, or null if the user is not
 * currently dragging a basis vector.
 * @type {number | null}
 */
let selectedColumn = null;


// Event Handlers

/**
 * Called when the user clicks on the grid.
 * 
 * Decides whether to start dragging a basis vector, and if so, which one.
 * @param {PointerEvent} ev The event information.
 */
function onGridPointerdown(ev) {
  // If the animation is playing, stop it as if the user pressed the Animate button.
  if (animationPlaying) {
    onAnimateButtonClick();
  }

  const canvasSize = getCanvasSize(gridElement);
  const pixelsPerUnit = getPixelsPerUnit(canvasSize);

  // The pointer's x- and y-coordinates in the grid, at canvas-pixel scale.
  // e.g. (1, 1) on the grid may have pointer coordinates of about (40, 40).
  const pointerX = ev.offsetX - canvasSize / 2;
  const pointerY = -(ev.offsetY - canvasSize / 2);

  // The matrix currently visible on the grid
  const matrix = inputMatrices[activeInputMatrixIndex];

  // For each basis vector (matrix column):
  for (let j = 0; j < matrix.size()[1]; j++) {
    // The basis vector's x- and y-coordinates in the grid, at canvas-pixel scale so that they can
    // be compared with the pointer coordinates.
    const vectorX = matrix.get([0, j]) * pixelsPerUnit;
    const vectorY = matrix.get([1, j]) * pixelsPerUnit;

    const distance = /** @type {number} */ (math.distance([pointerX, pointerY], [vectorX, vectorY]));

    // If the user clicked on this basis vector:
    if (distance < 15) {
      // Set a pointer capture to:
      // - Receive all mouse input until the mouse is let go.
      // - Capture an event when that happens.
      // https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events#capturing_the_pointer
      gridElement.setPointerCapture(ev.pointerId);

      // Start tracking pointer movement.
      gridElement.addEventListener('pointermove', onGridPointermove);

      // Update the state to show that we're dragging this basis vector.
      selectedColumn = j;

      return;
    }
  }
}

/**
 * Called during a basis vector drag whenever the pointer moves.
 * 
 * Updates the global matrix state and re-renders the grid.
 * @param {PointerEvent} ev The event information.
 */
function onGridPointermove(ev) {
  const canvasSize = getCanvasSize(gridElement);
  const pixelsPerUnit = getPixelsPerUnit(canvasSize);

  // The pointer's x- and y-coordinates in the grid.
  const pointerX = (ev.offsetX - canvasSize / 2) / pixelsPerUnit;
  const pointerY = -(ev.offsetY - canvasSize / 2) / pixelsPerUnit;

  console.assert(selectedColumn !== null);
  selectedColumn = /** @type {number} */ (selectedColumn);

  // The matrix currently accepting input.
  const inputMatrix = inputMatrices[activeInputMatrixIndex];

  // The vector's new x- and y-coordinates. Each step below adjusts them before they are stored.
  let targetX = pointerX;
  let targetY = pointerY;

  // If snapping is turned on, move the coordinates to the nearest snap point first. The rounding
  // and clamping below leave snapped values unchanged.
  if (snapToGrid) {
    targetX = snapToInterval(targetX, SNAP_INTERVAL);
    targetY = snapToInterval(targetY, SNAP_INTERVAL);
  }

  // Round to a fixed number of decimal places so that the text fields show exactly the values
  // used in calculations.
  targetX = roundToDecimals(targetX, DRAG_DECIMAL_PLACES);
  targetY = roundToDecimals(targetY, DRAG_DECIMAL_PLACES);

  // Keep the coordinates inside the allowed input range so that the text fields only ever show
  // values they would accept. This is done last so that dragging past the edge gives exactly 5.
  targetX = clamp(targetX, MIN_INPUT_VALUE, MAX_INPUT_VALUE);
  targetY = clamp(targetY, MIN_INPUT_VALUE, MAX_INPUT_VALUE);

  inputMatrix.set([0, selectedColumn], targetX);
  inputMatrix.set([1, selectedColumn], targetY);

  updateMatrixInputValues();

  // A drag always gives valid values, so clear any error left over from typing.
  inputErrorElement.textContent = '';
  for (const element of matrixInputElements) {
    element.removeAttribute('aria-invalid');
  }

  setGridBasisMatrix(inputMatrix);
  renderGrid();
}

/**
 * Called when the user lets go of a basis vector.
 * 
 * Frees the mouse movement tracker and resets the dragging state.
 */
function onGridLostPointercapture() {
  // Stop tracking pointer movement.
  gridElement.removeEventListener('pointermove', onGridPointermove);

  // Update the state to show that we're no longer dragging a basis vector.
  selectedColumn = null;
}


export { onGridPointerdown, onGridLostPointercapture };
