import { onGridPointerdown, onGridLostpointercapture } from './scripts/grid/input.js';
import { renderGrid } from './scripts/grid/render.js';
import { connectMatrixInputs } from './scripts/matrix-input.js';
import { activeInputMatrixIndex, inputMatrices } from './scripts/global_state.js';

const gridElement = /** @type {HTMLCanvasElement} */ (document.getElementById('grid'));
const matrixInputs = /** @type {NodeListOf<HTMLInputElement>} */ (
  document.querySelectorAll('#matrix-one .matrix-input')
);
const inputError = document.getElementById('matrix-input-error');
const refreshButton = document.getElementById('refresh-matrix');
if (refreshButton === null) {
  throw new Error('The matrix refresh button is missing.');
}
const previousButton = document.getElementById('toggle-previous-matrix');
if (previousButton === null) {
  throw new Error('The previous matrix toggle button is missing.');
}

let showPreviousMatrix = false;
/** @type {number[][] | null} */
let lastEntries = null;
/** @type {number[][] | null} */
let previousEntries = null;

/** @param {{ entries: number[][] }[]} matrixList */
function drawMatrix(matrixList) {
  const entries = matrixList[0].entries;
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
  renderGrid(gridElement, basisMatrix, true, previousMatrix);
}

const matrices = connectMatrixInputs(matrixInputs, inputError, drawMatrix);
gridElement.addEventListener('pointerdown', onGridPointerdown);
gridElement.addEventListener('lostpointercapture', onGridLostpointercapture);
gridElement.addEventListener('matrixchange', () => {
  const entries = /** @type {number[][]} */ (inputMatrices[activeInputMatrixIndex].toArray());
  if (activeInputMatrixIndex !== 0 || lastEntries === null) {
    return;
  }

  previousEntries = lastEntries.map((row) => [...row]);
  lastEntries = entries.map((row) => [...row]);
  matrices[0].entries = entries.map((row) => [...row]);
  matrixInputs.forEach((input, index) => {
    input.value = entries[Math.floor(index / 2)][index % 2].toString();
  });
});

refreshButton.addEventListener('click', () => drawMatrix(matrices));
previousButton.addEventListener('click', () => {
  showPreviousMatrix = !showPreviousMatrix;
  previousButton.setAttribute('aria-pressed', showPreviousMatrix.toString());
  previousButton.textContent = `Previous matrix: ${showPreviousMatrix ? 'on' : 'off'}`;
  drawMatrix(matrices);
});
drawMatrix(matrices);
export { gridElement };
