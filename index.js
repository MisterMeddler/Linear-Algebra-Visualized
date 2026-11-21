import { onGridPointerdown, onGridLostpointercapture } from './scripts/grid/input.js';
import { displaySettings, animationRunning, inputMatrices, activeInputMatrixIndex } from './scripts/global_state.js';
import { renderGrid } from './scripts/grid/render.js';


// HTML Elements

const gridElement = /** @type {HTMLCanvasElement} */ (document.getElementById('grid'));


// Button references

const animateButton = /** @type {HTMLButtonElement} */ (document.getElementById('animate-btn'));
const determinantButton = /** @type {HTMLButtonElement} */ (document.getElementById('determinant-btn'));
const eigenvectorsButton = /** @type {HTMLButtonElement} */ (document.getElementById('eigenvectors-btn'));


// Animation Button

animateButton.addEventListener('click', () => {
  animationRunning.currentlyAnimating = !animationRunning.currentlyAnimating;

  //Animation functionality goes here

  animateButton.classList.toggle('active', animationRunning.currentlyAnimating);
});


// Determinant Button

determinantButton.addEventListener('click', () => {
  displaySettings.showDeterminant = !displaySettings.showDeterminant;

  renderGrid(
    gridElement, inputMatrices[activeInputMatrixIndex], 
    displaySettings.showDeterminant,
    displaySettings.showEigenvectors
  );

  determinantButton.classList.toggle('active', displaySettings.showDeterminant);
});


// Eigenvectors Button

eigenvectorsButton.addEventListener('click', () => {
  displaySettings.showEigenvectors = !displaySettings.showEigenvectors;
  /*
  Commenting this out until Arlens Eigenvectors PR is active
  renderGrid(
    gridElement, inputMatrices[activeInputMatrixIndex], 
    displaySettings.showDeterminant, displaySettings.showEigenvectors
  );
  */
  eigenvectorsButton.classList.toggle('active', displaySettings.showEigenvectors);
});


// Event Listeners

gridElement.addEventListener('pointerdown', onGridPointerdown);
gridElement.addEventListener('lostpointercapture', onGridLostpointercapture);


// Visible Setup

renderGrid(
  gridElement, 
  math.matrix([
    [1, 0],
    [0, 1]
  ]),
  displaySettings.showDeterminant,
  displaySettings.showEigenvectors
);

export { gridElement };
