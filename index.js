import { onGridPointerdown, onGridLostpointercapture } from './scripts/grid/input.js';
import { renderGrid } from './scripts/grid/render.js';
import { connectMatrixInputs } from './scripts/matrix-input.js';
import { identityMatrix } from './scripts/math.js';
import {
  activeInputMatrixIndex,
  inputMatrices,
  setActiveInputMatrixIndex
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
const resetButton = document.getElementById('reset-btn');
if (resetButton === null) {
  throw new Error('The matrix reset button is missing.');
}
const refreshButton = document.getElementById('refresh-matrix');
if (refreshButton === null) {
  throw new Error('The matrix refresh button is missing.');
}
const previousButton = document.getElementById('toggle-previous-matrix');
if (previousButton === null) {
  throw new Error('The previous matrix toggle button is missing.');
}
const overlayButton = document.getElementById('toggle-matrix-overlay');
if (overlayButton === null) {
  throw new Error('The matrix overlay toggle button is missing.');
}

let showPreviousMatrix = false;
let showMatrixOverlay = false;
/** @type {number[][] | null} */
let lastEntries = null;
/** @type {number[][] | null} */
let previousEntries = null;

/** @param {{ entries: number[][] }[]} matrixList */
function drawMatrix(matrixList) {
  const entries = matrixList[activeInputMatrixIndex].entries;
  if (lastEntries === null || entries.some((row, i) =>
    row.some((value, j) => value !== lastEntries?.[i][j])
  )) {
    previousEntries = lastEntries;
    lastEntries = entries.map((row) => [...row]);
  }

  const basisMatrix = math.matrix(entries);
  inputMatrices[activeInputMatrixIndex] = basisMatrix;
  const previousMatrix = showPreviousMatrix && previousEntries !== null
    ? math.matrix(previousEntries)
    : null;
  const overlayMatrices = showMatrixOverlay
    ? inputMatrices.filter((_, index) => index !== activeInputMatrixIndex)
    : [];
  renderGrid(gridElement, basisMatrix, true, previousMatrix, overlayMatrices);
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

refreshButton.addEventListener('click', () => drawMatrix(matrices));
resetButton.addEventListener('click', () => {
  matrices.forEach((matrix, matrixIndex) => {
    const identity = identityMatrix();
    inputMatrices[matrixIndex] = identity;
    matrix.entries = /** @type {number[][]} */ (identity.toArray());
    matrixInputs[matrixIndex].forEach((input, index) => {
      input.value = matrix.entries[Math.floor(index / 2)][index % 2].toString();
      input.removeAttribute('aria-invalid');
    });
  });
  inputError.textContent = '';
  lastEntries = null;
  previousEntries = null;
  drawMatrix(matrices);
});
previousButton.addEventListener('click', () => {
  showPreviousMatrix = !showPreviousMatrix;
  previousButton.setAttribute('aria-pressed', showPreviousMatrix.toString());
  previousButton.textContent = `Previous matrix: ${showPreviousMatrix ? 'on' : 'off'}`;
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
