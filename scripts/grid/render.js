/** @import { Matrix } from 'mathjs' */

import { identityMatrix } from '../math.js';
import { getCanvasSize, getPixelsPerUnit, extent } from './config.js';

/**
 * Render a coordinate grid on the given `<canvas>` element with the given basis matrix.
 * @param {HTMLCanvasElement} canvas The `<canvas>` element on which to render the grid.
 * @param {Matrix} basis_matrix The basis matrix of the coordinate space to render.
 * @param {boolean} showDeterminant Whether to show a parallelogram representing the determinant.
 * @param {Matrix | null} previousMatrix The previous basis matrix
 * @param {Matrix[]} overlayMatrices Other basis matrices to display behind the active matrix, colors could get messy with more than 2
*/
function renderGrid(canvas, basis_matrix, showDeterminant, previousMatrix = null, overlayMatrices = []) {
  // Get the `<canvas>` element's context, which is necessary for drawing on it.
  const context = canvas.getContext('2d');
  if (context === null) {
    return;
  }

  // Reset the context to clear the previous grid.
  context.reset();

  // Get the `<canvas>` element's size, used for rendering the grid.
  const canvasSize = getCanvasSize(canvas);

  // Transform the `<canvas>` element's coordinate space to align with the visible coordinate
  // system. The translation moves the origin to the center of the canvas, and the scale inverts
  // the y-axis so that it faces up.
  context.translate(canvasSize / 2, canvasSize / 2);
  context.scale(1, -1);

  // The number of canvas pixels per unit in the coordinate space.
  const pixelsPerUnit = getPixelsPerUnit(canvasSize);

  // Render the grid elements in order. Later elements are drawn on top of earlier elements.

  // identity grid lines for reference
  renderGridLines(context, pixelsPerUnit, identityMatrix(), 1, 'gray');
  if (previousMatrix !== null) {
    renderGridLines(context, pixelsPerUnit, previousMatrix, 2, 'rgba(255, 105, 180, 0.25)');
  }
  const overlayColors = ['rgba(148, 80, 190, 0.65)', 'rgba(0, 150, 136, 0.65)'];
  overlayMatrices.forEach((matrix, index) => {
    const color = overlayColors[index % overlayColors.length];
    renderGridLines(context, pixelsPerUnit, matrix, 1.5, color);
    renderVector(context, pixelsPerUnit, math.column(matrix, 0), color);
    renderVector(context, pixelsPerUnit, math.column(matrix, 1), color);
  });
  // basis grid lines
  renderGridLines(context, pixelsPerUnit, basis_matrix, 2, 'dodgerblue');
  // determinant
  if (showDeterminant) {
    renderDeterminant(context, pixelsPerUnit, basis_matrix);
  }
  // axes
  renderAxes(context, pixelsPerUnit);
  // j-hat
  renderVector(context, pixelsPerUnit, math.column(basis_matrix, 1), 'limegreen');
  // i-hat
  renderVector(context, pixelsPerUnit, math.column(basis_matrix, 0), 'red');
}

/**
 * Render grid lines on a coordinate grid.
 * @param {CanvasRenderingContext2D} context The context on which to render the grid lines.
 * @param {number} pixelsPerUnit The number of canvas pixels per unit in the coordinate space.
 * @param {Matrix} basis_matrix The basis matrix of the coordinate space to render.
 * @param {number} line_width The width of the grid lines.
 * @param {string} line_color The color of the grid lines.
 */
function renderGridLines(context, pixelsPerUnit, basis_matrix, line_width, line_color) {
  // style
  context.lineWidth = line_width;
  context.strokeStyle = line_color;

  context.beginPath();

  // horizontal lines
  for (let i = 0; i < 31; i++) {
    // column-vector endpoints at the bottom-left and bottom-right, moving up with each iteration
    let from = math.matrix([[-extent * pixelsPerUnit], [(-extent + i) * pixelsPerUnit]]);
    let to = math.matrix([[extent * pixelsPerUnit], [(-extent + i) * pixelsPerUnit]]);

    // transform the endpoints according to the basis matrix
    from = math.multiply(basis_matrix, from);
    to = math.multiply(basis_matrix, to);

    context.moveTo(from.get([0, 0]), from.get([1, 0]));
    context.lineTo(to.get([0, 0]), to.get([1, 0]));
  }

  // vertical lines
  for (let i = 0; i < 31; i++) {
    // column-vector endpoints at the bottom-left and top-left, moving right with each iteration
    let from = math.matrix([[(-extent + i) * pixelsPerUnit], [-extent * pixelsPerUnit]]);
    let to = math.matrix([[(-extent + i) * pixelsPerUnit], [extent * pixelsPerUnit]]);

    // transform the endpoints according to the basis matrix
    from = math.multiply(basis_matrix, from);
    to = math.multiply(basis_matrix, to);

    context.moveTo(from.get([0, 0]), from.get([1, 0]));
    context.lineTo(to.get([0, 0]), to.get([1, 0]));
  }

  context.stroke();
}

/**
 * Render a parallelogram representing the determinant of the given basis matrix.
 * @param {CanvasRenderingContext2D} context The context on which to render the determinant.
 * @param {number} pixelsPerUnit The number of canvas pixels per unit in the coordinate space.
 * @param {Matrix} basis_matrix The basis matrix whose determinant to render.
 */
function renderDeterminant(context, pixelsPerUnit, basis_matrix) {
  const determinant = math.det(basis_matrix);

  if (math.abs(determinant) < 0.001) {
    return;
  }

  const negative = math.det(basis_matrix) < 0;

  // style
  context.lineWidth = 3;
  context.strokeStyle = negative ? 'darkviolet' : 'darkorange';
  context.fillStyle = negative ? 'plum' : 'gold';

  context.beginPath();

  // the x- and y-components of i-hat
  const ix = basis_matrix.get([0, 0]) * pixelsPerUnit;
  const iy = basis_matrix.get([1, 0]) * pixelsPerUnit;

  // the x- and y-components of j-hat
  const jx = basis_matrix.get([0, 1]) * pixelsPerUnit;
  const jy = basis_matrix.get([1, 1]) * pixelsPerUnit;

  // the four corners of the parallelogram
  context.moveTo(0, 0);
  context.lineTo(ix, iy);
  context.lineTo(ix + jx, iy + jy);
  context.lineTo(jx, jy);
  context.closePath();

  context.fill();
  context.stroke();
}

/**
 * Render axes on a coordinate grid.
 * @param {CanvasRenderingContext2D} context The context on which to render the axes.
 * @param {number} pixelsPerUnit The number of canvas pixels per unit in the coordinate space.
 */
function renderAxes(context, pixelsPerUnit) {
  // style
  context.lineWidth = 3;
  context.strokeStyle = 'black';

  context.beginPath();

  // x-axis
  context.moveTo(-extent * pixelsPerUnit, 0);
  context.lineTo(extent * pixelsPerUnit, 0);

  // y-axis
  context.moveTo(0, -extent * pixelsPerUnit);
  context.lineTo(0, extent * pixelsPerUnit);

  context.stroke();
}

/**
 * Render a vector from the origin to the given point on a coordinate grid.
 * @param {CanvasRenderingContext2D} context The context on which to render the vector.
 * @param {number} pixelsPerUnit The number of canvas pixels per unit in the coordinate space.
 * @param {Matrix} vector A 2-dimensional column vector.
 * @param {string} line_color The color of the vector.
 */
function renderVector(context, pixelsPerUnit, vector, line_color) {
  // style
  context.lineWidth = 3;
  context.strokeStyle = line_color;
  context.fillStyle = line_color;

  context.beginPath();

  // the distance from the base to the tip of the arrowhead
  const arrowheadLength = 10;
  // the distance between the back corners of the arrowhead
  const arrowheadWidth = 10;

  const x = vector.get([0, 0]);
  const y = vector.get([1, 0]);
  const magnitude = /** @type {number} */ (math.norm([x, y]));
  const sin = y / magnitude;
  const cos = x / magnitude;

  // the tip of the arrowhead
  const arrowheadTipX = x * pixelsPerUnit;
  const arrowheadTipY = y * pixelsPerUnit;

  // the point where the line meets the base of the arrowhead
  // strategy:
  // - start at the arrowhead tip
  // - walk backwards in each direction by subtracting the arrowhead's length, projected onto the 
  //   correct axis with cos or sin
  const arrowheadBaseX = arrowheadTipX - arrowheadLength * cos;
  const arrowheadBaseY = arrowheadTipY - arrowheadLength * sin;

  // the offset from the arrowhead base to one of its back corners
  // strategy:
  // - rotate 90 degrees by moving positively in one direction and negatively in the other
  // - scale by half of the arrowhead width since the offset will be applied in both directions
  const arrowCornerOffsetX = (arrowheadWidth / 2) * sin;
  const arrowCornerOffsetY = -(arrowheadWidth / 2) * cos;

  // the origin
  context.moveTo(0, 0);
  // the arrowhead base
  context.lineTo(arrowheadBaseX, arrowheadBaseY);
  // one of the arrow's back corners
  context.lineTo(arrowheadBaseX + arrowCornerOffsetX, arrowheadBaseY + arrowCornerOffsetY);
  // the tip of the arrowhead
  context.lineTo(arrowheadTipX, arrowheadTipY);
  // the other back corner
  context.lineTo(arrowheadBaseX - arrowCornerOffsetX, arrowheadBaseY - arrowCornerOffsetY);
  // the arrowhead base
  context.lineTo(arrowheadBaseX, arrowheadBaseY);

  context.fill();
  context.stroke();
}

export { renderGrid };
