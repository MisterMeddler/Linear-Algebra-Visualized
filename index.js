import { onGridPointerdown, onGridLostpointercapture } from './scripts/grid/input.js';
import { renderGrid } from './scripts/grid/render.js';

// HTML Elements

const gridElement = /** @type {HTMLCanvasElement} */ (document.getElementById('grid'));


// Event Listeners

gridElement.addEventListener('pointerdown', onGridPointerdown);
gridElement.addEventListener('lostpointercapture', onGridLostpointercapture);


// Visible Setup

renderGrid(
  gridElement, 
  math.matrix([
    [1, 0],
    [0, 1]
  ]),
  true,
);

export { gridElement };
