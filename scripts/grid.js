/** @import { Matrix } from 'mathjs' */

import { identityMatrix } from './math.js';

/**
 * Render a coordinate grid on the given `<canvas>` element with the given basis matrix.
 * @param {HTMLCanvasElement} canvas The `<canvas>` element on which to render the grid.
 * @param {Matrix} basis_matrix The basis matrix of the coordinate space to render.
 */
function renderGrid(canvas, basis_matrix) {
  // Get the `<canvas>` element's context, which is necessary for drawing on it.
  const context = canvas.getContext('2d');
  if (context === null) {
    return;
  }

  // Get the `<canvas>` element's size, used for rendering the grid.
  // The size is determined by the `width` and `height` properties in the HTML.
  // For now, the canvas must be square. This can adjust in the future if desired.
  console.assert(canvas.width === canvas.height);
  const canvasSize = canvas.width;

  // Transform the `<canvas>` element's coordinate space to align with the visible coordinate
  // system. The translation moves the origin to the center of the canvas, and the scale inverts
  // the y-axis so that it faces up.
  context.translate(canvasSize / 2, canvasSize / 2);
  context.scale(1, -1);

  // The number of canvas pixels per unit in the coordinate space.
  const pixelsPerUnit = canvasSize / 10;

  // How many units to display out from the origin.
  const extent = 15;

  // Render the grid elements in order. Later elements are drawn on top of earlier elements.

  renderGridLines(context, pixelsPerUnit, extent, identityMatrix(), 1, 'gray');
  renderGridLines(context, pixelsPerUnit, extent, basis_matrix, 2, 'dodgerblue');
  renderAxes(context, pixelsPerUnit, extent);
}

// All rendering functions assume a 30x30 grid. The default viewport is on the interval [-5, 5],
// while the entire grid is on the interval [-15, 15]. If the entire grid were a 3x3 square, the
// default viewport would be the center tile.
//
// This geometry motivates the formulas for drawing lines: Since (0, 0) is in the top left, the
// lines must extend from `-canvasSize` to `2 * canvasSize`, and the interval between grid lines is
// `canvasSize / 10`.

/**
 * Render grid lines on a coordinate grid.
 * @param {CanvasRenderingContext2D} context The context on which to render the grid lines.
 * @param {number} pixelsPerUnit The number of canvas pixels per unit in the coordinate space.
 * @param {number} extent How many units to display in every direction.
 * @param {Matrix} basis_matrix The basis matrix of the coordinate space to render.
 * @param {number} line_width The width of the grid lines.
 * @param {string} line_color The color of the grid lines.
 */
function renderGridLines(context, pixelsPerUnit, extent, basis_matrix, line_width, line_color) {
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
 * Render axes on a coordinate grid.
 * @param {CanvasRenderingContext2D} context The context on which to render the axes.
 * @param {number} pixelsPerUnit The number of canvas pixels per unit in the coordinate space.
 * @param {number} extent How many units to display in every direction.
 */
function renderAxes(context, pixelsPerUnit, extent) {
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

export { renderGrid };
