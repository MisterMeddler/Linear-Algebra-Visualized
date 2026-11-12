import { renderGrid } from './scripts/grid.js';
import { connectMatrixInputs } from './scripts/matrix-input.js';

let gridElement = /** @type {HTMLCanvasElement} */ (document.getElementById('grid'));
const matrixInputs = /** @type {NodeListOf<HTMLInputElement>} */ (
  document.querySelectorAll('.matrix input')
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
    // Keep a copy for later use
    previousEntries = lastEntries;
    lastEntries = entries.map((row) => [...row]);
  }
  const previousMatrix = showPreviousMatrix && previousEntries !== null
    ? math.matrix(previousEntries)
    : null;
  renderGrid(gridElement, math.matrix(entries), previousMatrix);
}

const matrices = connectMatrixInputs(matrixInputs, inputError, drawMatrix);
refreshButton.addEventListener('click', () => drawMatrix(matrices));
previousButton.addEventListener('click', () => {
  showPreviousMatrix = !showPreviousMatrix;
  previousButton.setAttribute('aria-pressed', showPreviousMatrix.toString());
  previousButton.textContent = `Previous matrix: ${showPreviousMatrix ? 'on' : 'off'}`;
  drawMatrix(matrices);
});
drawMatrix(matrices);
