/** @import { Matrix } from 'mathjs' */

import { identityMatrix } from '../math.js';
import { gridElement } from '../../index.js';
import { activeInputMatrixIndex } from '../global_state.js';
import { MATRIX_COLORS } from '../matrices/colors.js';
import { rawRenderGrid } from './rendering.js';


// State

/**
 * The matrix to render on the grid.
 */
let basisMatrix = identityMatrix();

let gridScale = 1;

// null means just use the selected matrix's color
/** @type {string | null} */
let gridLineColor = null;

/**
 * Whether to show the determinant.
 */
let showDeterminant = false;

/**
 * Whether to show the eigenvectors.
 */
let showEigenvectors = false;


// Setters

/**
 * Set the basis matrix to render on the grid.
 * 
 * This function does not actually render the grid; use `renderGrid` for that.
 * @param {Matrix} matrix The matrix to render on the grid.
 */
function setGridBasisMatrix(matrix) {
  basisMatrix = matrix;
}

/** @param {number} scale */
function setGridScale(scale) {
  gridScale = scale;
}

/** @param {string | null} color */
function setGridLineColor(color) {
  gridLineColor = color;
}

/**
 * Toggle whether the grid shows the determinant.
 */
function toggleShowDeterminant() {
  showDeterminant = !showDeterminant;
}

/**
 * Toggle whether the grid shows the eigenvectors.
 */
function toggleShowEigenvectors() {
  showEigenvectors = !showEigenvectors;
}


// Render

/**
 * Render the saved grid configuration. To modify the configuration, use `setGridBasisMatrix`,
 * `toggleShowDetermimant`, or `toggleShowEigenvectors`.
 */
function renderGrid() {
  const lineColor = gridLineColor ?? MATRIX_COLORS[activeInputMatrixIndex];
  rawRenderGrid(gridElement, basisMatrix, showDeterminant, showEigenvectors, gridScale, lineColor);
}


export {
  setGridBasisMatrix, setGridScale, setGridLineColor,
  showDeterminant, toggleShowDeterminant,
  showEigenvectors, toggleShowEigenvectors,
  renderGrid
};
