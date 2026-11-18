import { renderGrid } from './scripts/grid.js';

let gridElement = /** @type {HTMLCanvasElement} */ (document.getElementById('grid'));

renderGrid(
  gridElement, 
  math.matrix([
    [2, 1],
    [1, 2]
  ]),
  true,
  true
);
