import { parseEntry } from './validation.js';

/**
 * Connect four matrix fields to a saved matrix object and updates
 * @param {NodeListOf<HTMLInputElement>} inputs The four fields by row
 * @param {HTMLElement | null} errorMessage error catch
 * @param {(matrices: { entries: number[][] }[]) => void} onSave
 * @returns {{ entries: number[][] }[]}
 */
function connectMatrixInputs(inputs, errorMessage, onSave) {
  if (inputs.length !== 4) {
    throw new Error('The matrix needs exactly four input fields.');
  }
  if (errorMessage === null) {
    throw new Error('The matrix input error message element is missing.');
  }

  // Keep saved values in rows so they match the page look
  const matrix = {
    entries: [
      [1, 0],
      [0, 1]
    ]
  };
  const matrices = [matrix];

  inputs.forEach((input, index) => {
    const row = Math.floor(index / 2);
    const column = index % 2;
    input.value = matrix.entries[row][column].toString();

    const saveEntry = () => {
      const result = parseEntry(input.value);
      if (result.error !== null) {
        input.setAttribute('aria-invalid', 'true');
        errorMessage.textContent = result.error;
        return;
      }

      input.removeAttribute('aria-invalid');
      errorMessage.textContent = '';
      matrix.entries[row][column] = result.value;
      onSave(matrices);
    };

    input.addEventListener('input', saveEntry);
    input.addEventListener('blur', saveEntry);
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        saveEntry();
      }
    });
  });

  return matrices;
}

export { connectMatrixInputs };
