import { animationPlaying, setAnimationPlaying, inputMatrices, activeInputMatrixIndex } from './global_state.js';
import {
  animateButton, determinantButton, eigenvectorsButton, snapButton,
  inputErrorElement, matrixInputElements
} from '../index.js';
import { onGridLostPointercapture } from './grid/input.js';
import { startAnimation, stopAnimation } from './grid/animation.js';
import { identityMatrix } from './math.js';
import { updateMatrixInputValues } from './matrices/update.js';
import {
  renderGrid, setGridBasisMatrix,
  showDeterminant, toggleShowDeterminant,
  showEigenvectors, toggleShowEigenvectors,
  snapToGrid, toggleSnapToGrid
} from './grid/grid.js';

/**
 * Called when the user clicks the Animate button.
 */
function onAnimateButtonClick() {
  setAnimationPlaying(!animationPlaying);

  animateButton.classList.toggle('active', animationPlaying);
  
  // If the animation just started:
  if (animationPlaying) {
    // Disconnect any basis vector drag that is in progress.
    onGridLostPointercapture();

    // Start the animation.
    startAnimation();
  }
  // If the animation was just canceled:
  else {
    // Stop the animation.
    stopAnimation();
  }
}

/**
 * Called when the user clicks the Determinant button.
 */
function onDeterminantButtonClick() {
  toggleShowDeterminant();

  determinantButton.classList.toggle('active', showDeterminant);

  renderGrid();
}

/**
 * Called when the user clicks the Eigenvectors button.
 */
function onEigenvectorsButtonClick() {
  toggleShowEigenvectors();

  eigenvectorsButton.classList.toggle('active', showEigenvectors);

  renderGrid();
}

/**
 * Called when the user clicks the Snap to Grid button.
 */
function onSnapButtonClick() {
  toggleSnapToGrid();

  snapButton.classList.toggle('active', snapToGrid);
}

/**
 * Called when the user clicks the Reset button.
 */
function onResetButtonClick() {
  // Resets the animation first
  if (animationPlaying) {
    onAnimateButtonClick();
  }

  for (let i = 0; i < inputMatrices.length; i++) {
    inputMatrices[i] = identityMatrix();
  }

  updateMatrixInputValues();

  // A reset always gives valid values so we can clear the input errors
  inputErrorElement.textContent = '';
  for (const element of matrixInputElements) {
    element.removeAttribute('aria-invalid');
  }

  setGridBasisMatrix(inputMatrices[activeInputMatrixIndex]);
  renderGrid();
}

export { onAnimateButtonClick, onDeterminantButtonClick, onEigenvectorsButtonClick, onSnapButtonClick, onResetButtonClick };
