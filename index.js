import { onGridPointerdown, onGridLostPointercapture } from './scripts/grid/input.js';
import { renderGrid, setGridBasisMatrix } from './scripts/grid/grid.js';
import {
  onAnimateButtonClick,
  onDeterminantButtonClick,
  onEigenvectorsButtonClick,
  onSnapButtonClick,
  onResetButtonClick
} from './scripts/buttons.js';
import { identityMatrix } from './scripts/math.js';
import {
  onMatrixInputFocus,
  onMatrixInputInput,
  onMatrixInputKeydown,
  setInitialMatrixInputValues
} from './scripts/matrices/setup.js';


// HTML Elements

/** @type {HTMLDivElement[]} */
const matrixElements = [];
for (const element of document.getElementsByClassName('matrix')) {
  matrixElements.push(/** @type {HTMLInputElement} */ (element));
}

/** @type {HTMLInputElement[]} */
const matrixInputElements = [];
for (const element of document.getElementsByClassName('matrix-input')) {
  matrixInputElements.push(/** @type {HTMLInputElement} */ (element));
}

const inputErrorElement =/** @type {HTMLParagraphElement} */ (document.getElementById('matrix-input-error'));

const gridElement = /** @type {HTMLCanvasElement} */ (document.getElementById('grid'));

const animateButton = /** @type {HTMLButtonElement} */ (document.getElementById('animate-btn'));
const determinantButton = /** @type {HTMLButtonElement} */ (document.getElementById('determinant-btn'));
const eigenvectorsButton = /** @type {HTMLButtonElement} */ (document.getElementById('eigenvectors-btn'));
const snapButton = /** @type {HTMLButtonElement} */ (document.getElementById('snap-btn'));
const resetButton = /** @type {HTMLButtonElement} */ (document.getElementById('reset-btn'));


// Event Listeners

for (const matrixInputElement of matrixInputElements) {
  matrixInputElement.addEventListener('focus', onMatrixInputFocus);
  matrixInputElement.addEventListener('input', onMatrixInputInput);
  matrixInputElement.addEventListener('keydown', onMatrixInputKeydown);
}

gridElement.addEventListener('pointerdown', onGridPointerdown);
gridElement.addEventListener('lostpointercapture', onGridLostPointercapture);

animateButton.addEventListener('click', onAnimateButtonClick);
determinantButton.addEventListener('click', onDeterminantButtonClick);
eigenvectorsButton.addEventListener('click', onEigenvectorsButtonClick);
snapButton.addEventListener('click', onSnapButtonClick);
resetButton.addEventListener('click', onResetButtonClick);


// Setup

setInitialMatrixInputValues(matrixInputElements);

setGridBasisMatrix(identityMatrix());
renderGrid();


export {
  matrixElements,
  matrixInputElements,
  inputErrorElement,
  gridElement,
  animateButton,
  determinantButton,
  eigenvectorsButton,
  snapButton,
  resetButton
};
