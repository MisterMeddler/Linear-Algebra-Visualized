/* 
 * This file is INTERNAL to the grid library and should not be imported outside of the `grid/`
 * directory.
 */

/**
 * The size of the given canvas.
 * @param {HTMLCanvasElement} canvas The canvas to find the size of.
 * @returns {number} The size (in pixels) of the given canvas.
 */
function getCanvasSize(canvas) {
  // The size is determined by the `width` and `height` properties in the HTML.
  // For now, the canvas must be square. This can adjust in the future if desired.
  console.assert(canvas.width === canvas.height);
  return canvas.width;
}

/**
 * The number of canvas pixels per unit in the grid's default coordinate space.
 * @param {number} canvasSize The size of the canvas to render the grid on.
 * @returns {number} The number of canvas pixels per unit in the grid's default coordinate space.
 */
function getPixelsPerUnit(canvasSize) {
  return canvasSize / 10;
}

/**
 * The number of units to display in every direction out from the origin.
 */
const extent = 15


export { getCanvasSize, getPixelsPerUnit, extent };
