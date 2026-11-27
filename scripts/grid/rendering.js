/* 
 * This file is INTERNAL to the grid library and should not be imported outside of the `grid/`
 * directory.
 */

/** @import { Matrix } from 'mathjs' */

import { identityMatrix, realEigenvectors, isScalingMatrix } from '../math.js';
import { getCanvasSize, getPixelsPerUnit, extent } from './config.js';
import { ZERO_TOLERANCE } from '../constants.js';

/**
 * Render a coordinate grid on the given `<canvas>` element with the given basis matrix.
 * 
 * Do not call this function directly from consuming code; instead, use `renderGrid` from 'grid.js'
 * to automatically apply saved configuration.
 * @param {HTMLCanvasElement} canvas The `<canvas>` element on which to render the grid.
 * @param {Matrix} basis_matrix The basis matrix of the coordinate space to render.
 * @param {boolean} showDeterminant Whether to show a parallelogram representing the determinant.
 * @param {boolean} showEigenvectors Whether to show lines along the real eigenvectors.
 * @param {number} scale The animation zoom scale
 * @param {string} lineColor The color of the transformed grid lines
 */
function rawRenderGrid(canvas, basis_matrix, showDeterminant, showEigenvectors, scale, lineColor) {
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
  const pixelsPerUnit = getPixelsPerUnit(canvasSize) * scale;

  // Render the grid elements in order. Later elements are drawn on top of earlier elements.

  // identity grid lines for reference
  renderGridLines(context, pixelsPerUnit, identityMatrix(), 1, 'gray');
  // basis grid lines
  renderGridLines(context, pixelsPerUnit, basis_matrix, 2, lineColor);
  // determinant
  if (showDeterminant) {
    renderDeterminant(context, pixelsPerUnit, basis_matrix);
  }
  //eigenvectors
  if (showEigenvectors) {
    renderEigenvectors(context, pixelsPerUnit, basis_matrix);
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

  const step = Math.max(1, Math.ceil(getCanvasSize(context.canvas) / (2 * pixelsPerUnit * extent)));
  const visibleExtent = extent * step;

  // horizontal lines
  for (let i = 0; i < 31; i++) {
    // column-vector endpoints at the bottom-left and bottom-right, moving up with each iteration
    let from = math.matrix([[-visibleExtent * pixelsPerUnit], [(-visibleExtent + i * step) * pixelsPerUnit]]);
    let to = math.matrix([[visibleExtent * pixelsPerUnit], [(-visibleExtent + i * step) * pixelsPerUnit]]);

    // transform the endpoints according to the basis matrix
    from = math.multiply(basis_matrix, from);
    to = math.multiply(basis_matrix, to);

    context.moveTo(from.get([0, 0]), from.get([1, 0]));
    context.lineTo(to.get([0, 0]), to.get([1, 0]));
  }

  // vertical lines
  for (let i = 0; i < 31; i++) {
    // column-vector endpoints at the bottom-left and top-left, moving right with each iteration
    let from = math.matrix([[(-visibleExtent + i * step) * pixelsPerUnit], [-visibleExtent * pixelsPerUnit]]);
    let to = math.matrix([[(-visibleExtent + i * step) * pixelsPerUnit], [visibleExtent * pixelsPerUnit]]);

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

  if (math.abs(determinant) < ZERO_TOLERANCE) {
    return;
  }

  const negative = math.det(basis_matrix) < 0;

  // style
  context.lineWidth = 3;
  // bluish green and yellow so they don't clash with the matrix colors
  context.strokeStyle = negative ? '#A89A00' : '#009E73';
  context.fillStyle = negative ? '#F0E442' : '#B3E2D5';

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
 * Render a line through the origin along each real eigenvector of the given basis matrix.
 * @param {CanvasRenderingContext2D} context The context on which to render the eigenvectors.
 * @param {number} pixelsPerUnit The number of canvas pixels per unit in the coordinate space.
 * @param {Matrix} basis_matrix The basis matrix whose eigenvectors to render.
 */
function renderEigenvectors(context, pixelsPerUnit, basis_matrix) {
  // every direction is an eigenvector, so obviously we can't draw that
  if (isScalingMatrix(basis_matrix)) {
    renderMessage(context, 'Every vector is an eigenvector');
    return;
  }

  const eigenvectors = realEigenvectors(basis_matrix);

  // no direction stays on its own line, such as in a rotation
  if (eigenvectors.length === 0) {
    renderMessage(context, 'No real eigenvectors');
    return;
  }

  
  // style
  context.lineWidth = 3;
  context.strokeStyle = '#333333';
  context.setLineDash([10, 5]);

  context.beginPath();

  for (const { vector } of eigenvectors) {
    // how far to go from the origin, in pixels, to reach past the edge of the grid
    const length = Math.max(extent * pixelsPerUnit, getCanvasSize(context.canvas));

    //the x and y components of the eigenvector, stretched to that length
    const x = vector.get([0]) * length;
    const y = vector.get([1]) * length;

    // a line from one side of the grid to the other through the origin
    context.moveTo(-x, -y);
    context.lineTo(x, y);
  }

  // draw it all now
  context.stroke();

  // turn dashes back off :)
  context.setLineDash([]);
}

/**
 * Render a short message in the top-left corner of the grid. Needed for 
 * eigenvector special cases. Temporary, just needed a place to put
 * these messages.
 * @param {CanvasRenderingContext2D} context The context on which to render the message.
 * @param {string} message  The text to show.
 */
function renderMessage(context, message) {
  // the canvas's width in pixels, read from the canvas this context draws on
  const canvasSize = context.canvas.width;

  // style
  context.fillStyle = 'deeppink';
  context.font = 'bold 16px monospace';

  // The grid's coordinate space is flipped so that y faces up
  // This would be an issue for my text message...
  context.save(); //save it
  context.scale(1, -1);
  context.fillText(message, -canvasSize / 2 + 10, -canvasSize / 2 + 25);
  context.restore(); //put it all back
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
  const length = Math.max(extent * pixelsPerUnit, getCanvasSize(context.canvas) / 2);

  // x-axis
  context.moveTo(-length, 0);
  context.lineTo(length, 0);

  // y-axis
  context.moveTo(0, -length);
  context.lineTo(0, length);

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

export { rawRenderGrid };
