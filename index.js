import { onGridPointerdown, onGridLostPointercapture } from './scripts/grid/input.js';
import { renderGrid, setGridBasisMatrix } from './scripts/grid/grid.js';
import {
  onAnimateButtonClick,
  onDeterminantButtonClick,
  onEigenvectorsButtonClick
} from './scripts/buttons.js';
import { identityMatrix } from './scripts/math.js';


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

setGridBasisMatrix(identityMatrix());
renderGrid();


export { gridElement, animateButton, determinantButton, eigenvectorsButton };
