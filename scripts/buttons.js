import {
  inputMatrices, activeInputMatrixIndex,
  animationPlaying, setAnimationPlaying,
  displaySettings
} from './global_state.js';
import { gridElement, animateButton, determinantButton, eigenvectorsButton } from '../index.js';
import { renderGrid } from './grid/render.js';

/**
 * Called when the user clicks the Animate button.
 * @param {PointerEvent} ev The event information.
 */
function onAnimateButtonClick(ev) {
  setAnimationPlaying(!animationPlaying);
  
  animateButton.classList.toggle('active', animationPlaying);
  
  // If the animation just started:
  if (animationPlaying) {
    // TODO: Add animation logic.
  }
  // If the animation was just canceled:
  else {
    // TODO: Add animation logic.
  }
}

/**
 * Called when the user clicks the Determinant button.
 * @param {PointerEvent} ev The event information.
 */
function onDeterminantButtonClick(ev) {
  displaySettings.showDeterminant = !displaySettings.showDeterminant;

  determinantButton.classList.toggle('active', displaySettings.showDeterminant);

  // Don't update the grid if the animation is playing; the animation will re-render it on the next
  // frame.
  if (!animationPlaying) {
    renderGrid(
      gridElement,
      inputMatrices[activeInputMatrixIndex], 
      displaySettings.showDeterminant,
      displaySettings.showEigenvectors
    );
  }
}

/**
 * Called when the user clicks the Eigenvectors button.
 * @param {PointerEvent} ev The event information.
 */
function onEigenvectorsButtonClick(ev) {
  displaySettings.showEigenvectors = !displaySettings.showEigenvectors;

  eigenvectorsButton.classList.toggle('active', displaySettings.showEigenvectors);

  // Don't update the grid if the animation is playing; the animation will re-render it on the next
  // frame.
  if (!animationPlaying) {
    renderGrid(
      gridElement,
      inputMatrices[activeInputMatrixIndex], 
      displaySettings.showDeterminant,
      displaySettings.showEigenvectors
    );
  }
}

export { onAnimateButtonClick, onDeterminantButtonClick, onEigenvectorsButtonClick };
