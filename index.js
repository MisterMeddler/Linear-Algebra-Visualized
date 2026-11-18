import { renderGrid } from './scripts/grid.js';

let gridElement = /** @type {HTMLCanvasElement} */ (document.getElementById('grid'));

renderGrid(
  gridElement, 
  math.matrix([
    [1, 0],
    [0, 1]
  ]),
  true,
  true
);
