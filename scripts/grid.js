/**
 * Render a coordinate grid on the given `<canvas>` element.
 * @param {HTMLCanvasElement} canvas The `<canvas>` element on which to render the grid.
 */
export default function renderGrid(canvas) {
  // Get the `<canvas>` element's context, which is necessary for drawing on it.
  let context = canvas.getContext('2d');
  if (context === null) {
    return;
  }

  // Get the `<canvas>` element's size, used for rendering the grid.
  // The size is determined by the `width` and `height` properties in the HTML.
  // For now, the canvas must be square. This can adjust in the future if desired.
  console.assert(canvas.width === canvas.height);
  let canvasSize = canvas.width;

  // Render the grid elements in order. Later elements are drawn on top of earlier elements.
  renderGridLines(context, canvasSize);
  renderAxes(context, canvasSize);
}

// All rendering functions assume a 30x30 grid. The default viewport is on the interval [-5, 5],
// while the entire grid is on the interval [-15, 15]. If the entire grid were a 3x3 square, the
// default viewport would be the center tile.
//
// This geometry motivates the formulas for drawing lines: Since (0, 0) is in the top left, the
// lines must extend from `-canvasSize` to `2 * canvas` size, and the interval between grid lines
// is `canvasSize / 10`.

/**
 * Render grid lines on a coordinate grid.
 * @param {CanvasRenderingContext2D} context The context on which to render the axes.
 * @param {number} canvasSize The size of the canvas.
 */
function renderGridLines(context, canvasSize) {
  // style
  context.lineWidth = 1;
  context.strokeStyle = 'gray';

  context.beginPath();

  // horizontal lines
  for (let i = 0; i < 31; i++) {
    context.moveTo(-canvasSize, -canvasSize + i * canvasSize / 10);
    context.lineTo(2 * canvasSize, -canvasSize + i * canvasSize / 10);
  }

  // vertical lines
  for (let i = 0; i < 31; i++) {
    context.moveTo(-canvasSize + i * canvasSize / 10, -canvasSize);
    context.lineTo(-canvasSize + i * canvasSize / 10, 2 * canvasSize);
  }

  context.stroke();
}

/**
 * Render axes on a coordinate grid.
 * @param {CanvasRenderingContext2D} context The context on which to render the axes.
 * @param {number} canvasSize The size of the canvas.
 */
function renderAxes(context, canvasSize) {
  // style
  context.lineWidth = 3;
  context.strokeStyle = 'black';

  context.beginPath();

  // x-axis
  context.moveTo(-canvasSize, canvasSize / 2);
  context.lineTo(2 * canvasSize, canvasSize / 2);

  // y-axis
  context.moveTo(canvasSize / 2, -canvasSize);
  context.lineTo(canvasSize / 2, 2 * canvasSize);

  context.stroke();
}
