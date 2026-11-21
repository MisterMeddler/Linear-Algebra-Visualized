import { onGridPointerdown, onGridLostPointercapture } from './scripts/grid/input.js';
import { displaySettings } from './scripts/global_state.js';
import { renderGrid } from './scripts/grid/render.js';
import {
  onAnimateButtonClick,
  onDeterminantButtonClick,
  onEigenvectorsButtonClick
} from './scripts/buttons.js';


// HTML Elements

const gridElement = /** @type {HTMLCanvasElement} */ (document.getElementById('grid'));

const animateButton = /** @type {HTMLButtonElement} */ (document.getElementById('animate-btn'));
const determinantButton = /** @type {HTMLButtonElement} */ (document.getElementById('determinant-btn'));
const eigenvectorsButton = /** @type {HTMLButtonElement} */ (document.getElementById('eigenvectors-btn'));


// Event Listeners

gridElement.addEventListener('pointerdown', onGridPointerdown);
gridElement.addEventListener('lostpointercapture', onGridLostPointercapture);

animateButton.addEventListener('click', onAnimateButtonClick);
determinantButton.addEventListener('click', onDeterminantButtonClick);
eigenvectorsButton.addEventListener('click', onEigenvectorsButtonClick);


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

export { gridElement, animateButton, determinantButton, eigenvectorsButton };
