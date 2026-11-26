import {
  activeInputMatrixIndex, setActiveInputMatrixIndex,
  animationPlaying,
  inputMatrices
} from '../global_state.js';
import { inputErrorElement, matrixElements, matrixInputElements,  } from '../../index.js';
import { renderGrid, setGridBasisMatrix } from '../grid/grid.js';
import { parseEntry } from '../validation.js';
import { onAnimateButtonClick } from '../buttons.js';


// Event Handlers

/**
 * Called when the user focuses on a matrix input (by clicking on it or tabbing to it).
 * @param {FocusEvent} ev The event information.
 */
function onMatrixInputFocus(ev) {
  // If the animation is playing, stop it as if the user pressed the Animate button.
  if (animationPlaying) {
    onAnimateButtonClick();
  }

  const matrixInputElement = /** @type {HTMLInputElement} */ (ev.currentTarget);
  const matrixIndex = math.floor(matrixInputElements.indexOf(matrixInputElement) / 4);

  setActiveInputMatrixIndex(matrixIndex);

  for (const [index, element] of matrixElements.entries()) {
    element.classList.toggle('active', index === matrixIndex);
  }

  // Do not render while animating.
  if (!animationPlaying) {
    setGridBasisMatrix(inputMatrices[activeInputMatrixIndex]);
    renderGrid();
  }
}

/**
 * Called when the user updates a matrix input.
 * @param {InputEvent} ev The event information.
 */
function onMatrixInputInput(ev) {
  const matrixInputElement = /** @type {HTMLInputElement} */ (ev.currentTarget);
  const parsedValue = parseEntry(matrixInputElement.value);

  if (parsedValue.value !== null) {
    matrixInputElement.removeAttribute('aria-invalid');
    inputErrorElement.textContent = '';

    const matrixInputElementIndex = matrixInputElements.indexOf(matrixInputElement);
    inputMatrices[activeInputMatrixIndex].set(
      [math.floor(matrixInputElementIndex % 4 / 2), matrixInputElementIndex % 2],
      parsedValue.value
    );

    // Do not render while animating.
    if (!animationPlaying) {
      setGridBasisMatrix(inputMatrices[activeInputMatrixIndex]);
      renderGrid();
    }
  } else {
    matrixInputElement.setAttribute('aria-invalid', 'true');
    inputErrorElement.textContent = parsedValue.error;
  }
}

/**
 * Called when the user presses a key while focused on a matrix input.
 * @param {KeyboardEvent} ev The event information.
 */
function onMatrixInputKeydown(ev) {
  if (ev.key === 'Enter') {
    ev.preventDefault();
  }
}


// Setup

/**
 * Set the initial identity-matrix values of the matrix input elements.
 * @param {HTMLInputElement[]} matrixInputElements The HTML input elements for all matrix inputs.
 */
function setInitialMatrixInputValues(matrixInputElements) {
  for (const [index, element] of matrixInputElements.entries()) {
    element.value = (math.floor((index + 3) / 2) % 2).toString();
  }
}


export {
  onMatrixInputFocus,
  onMatrixInputInput,
  onMatrixInputKeydown,
  setInitialMatrixInputValues
};
