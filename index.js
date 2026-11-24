import { onGridPointerdown, onGridLostpointercapture } from './scripts/grid/input.js';
import { renderGrid } from './scripts/grid/render.js';
import { connectMatrixInputs } from './scripts/matrix-input.js';
import {
  activeInputMatrixIndex,
  inputMatrices,
  setActiveInputMatrixIndex,
  displaySettings,
  animationRunning
} from './scripts/global_state.js';

const gridElement = /** @type {HTMLCanvasElement} */ (document.getElementById('grid'));
const matrixIds = ['matrix-one', 'matrix-two', 'matrix-three'];
const matrixInputs = matrixIds.map((id) => {
  const container = document.getElementById(id);
  if (container === null) {
    throw new Error(`The ${id} input container is missing.`);
  }
  return /** @type {NodeListOf<HTMLInputElement>} */ (
    container.querySelectorAll('.matrix-input')
  );
});
const inputError = document.getElementById('matrix-input-error');
if (inputError === null) {
  throw new Error('The matrix input error message element is missing.');
}
const overlayButton = document.getElementById('toggle-matrix-overlay');
if (overlayButton === null) {
  throw new Error('The matrix overlay toggle button is missing.');
}

let showMatrixOverlay = false;

/** @param {{ entries: number[][] }[]} matrixList */
function drawMatrix(matrixList) {
  const entries = matrixList[activeInputMatrixIndex].entries;
  const basisMatrix = math.matrix(entries);
  inputMatrices[activeInputMatrixIndex] = basisMatrix;
  const overlayMatrices = showMatrixOverlay
    ? inputMatrices.filter((_, index) => index !== activeInputMatrixIndex)
    : [];
  renderGrid(gridElement, basisMatrix, displaySettings.showDeterminant, displaySettings.showEigenvectors, overlayMatrices);
  matrixIds.forEach((id, index) => {
    const container = document.getElementById(id);
    container?.classList.toggle('active', index === activeInputMatrixIndex);
  });
}

function selectMatrix(index) {
  setActiveInputMatrixIndex(index);
  drawMatrix(matrices);
}

/** @type {{ entries: number[][] }[]} */
const matrices = connectMatrixInputs(matrixInputs, inputError, selectMatrix, (updatedMatrices, index) => {
  setActiveInputMatrixIndex(index);
  inputMatrices[index] = math.matrix(updatedMatrices[index].entries);
  drawMatrix(updatedMatrices);
});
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

  drawMatrix(matrices);

  determinantButton.classList.toggle('active', displaySettings.showDeterminant);
});


// Eigenvectors Button

eigenvectorsButton.addEventListener('click', () => {
  displaySettings.showEigenvectors = !displaySettings.showEigenvectors;
  drawMatrix(matrices);
  eigenvectorsButton.classList.toggle('active', displaySettings.showEigenvectors);
});


// Event Listeners

gridElement.addEventListener('pointerdown', onGridPointerdown);
gridElement.addEventListener('lostpointercapture', onGridLostpointercapture);
gridElement.addEventListener('matrixchange', () => {
  const entries = /** @type {number[][]} */ (inputMatrices[activeInputMatrixIndex].toArray());
  matrices[activeInputMatrixIndex].entries = entries.map((row) => [...row]);
  matrixInputs[activeInputMatrixIndex].forEach((input, index) => {
    input.value = entries[Math.floor(index / 2)][index % 2].toString();
  });
  drawMatrix(matrices);
});

overlayButton.addEventListener('click', () => {
  showMatrixOverlay = !showMatrixOverlay;
  overlayButton.setAttribute('aria-pressed', showMatrixOverlay.toString());
  overlayButton.textContent = `Overlay all matrices: ${showMatrixOverlay ? 'on' : 'off'}`;
  drawMatrix(matrices);
});
drawMatrix(matrices);
export { gridElement };
