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

/**
 * Whether to show the determinant.
 */
let showDeterminant = false;

/**
 * Whether to show the eigenvectors.
 */
let showEigenvectors = false;

/**
 * Whether dragged basis vectors snap to the grid.
 */
let snapToGrid = false;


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

/**
 * Toggle whether dragged basis vectors snap to the grid.
 */
function toggleSnapToGrid() {
  snapToGrid = !snapToGrid;
}


// Render

/**
 * Render the saved grid configuration. To modify the configuration, use `setGridBasisMatrix`,
 * `toggleShowDetermimant`, or `toggleShowEigenvectors`.
 */
function renderGrid() {
  const lineColor = MATRIX_COLORS[activeInputMatrixIndex];
  rawRenderGrid(gridElement, basisMatrix, showDeterminant, showEigenvectors, lineColor);
}


export {
  setGridBasisMatrix,
  showDeterminant, toggleShowDeterminant,
  showEigenvectors, toggleShowEigenvectors,
  snapToGrid, toggleSnapToGrid,
  renderGrid
};
