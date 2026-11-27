import {animationPlaying, setAnimationPlaying } from './global_state.js';
import { animateButton, determinantButton, eigenvectorsButton } from '../index.js';
import { onGridLostPointercapture } from './grid/input.js';
import { startAnimation, stopAnimation } from './grid/animate.js';
import { supportsOklabMixing } from './matrices/colors.js';
import {
  renderGrid,
  showDeterminant, toggleShowDeterminant,
  showEigenvectors, toggleShowEigenvectors
} from './grid/grid.js';

/**
 * Called when the user clicks the Animate button.
 */
function onAnimateButtonClick() {
  if (!animationPlaying && !supportsOklabMixing()) {
    window.alert('Your browser does not support the color transitions used by this animation');
    return;
  }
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

export { onAnimateButtonClick, onDeterminantButtonClick, onEigenvectorsButtonClick };
