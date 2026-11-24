import { parseEntry } from './validation.js';

/**
 * Connect three groups of four matrix fields to the saved matrix values
 * @param {NodeListOf<HTMLInputElement>[]} inputGroups By row
 * @param {HTMLElement | null} errorMessage Error display
 * @param {(index: number) => void} onSelect Called for each matrix activation to switch focus
 * @param {(matrices: { entries: number[][] }[], index: number) => void} onSave
 * @returns {{ entries: number[][] }[]}
 */
function connectMatrixInputs(inputGroups, errorMessage, onSelect, onSave) {
  if (inputGroups.length !== 3 || inputGroups.some((inputs) => inputs.length !== 4)) {
    throw new Error('There must be three matrices with exactly four input fields each.');
  }
  if (errorMessage === null) {
    throw new Error('The matrix input error message element is missing.');
  }

  const matrices = inputGroups.map(() => ({
    entries: [
      [1, 0],
      [0, 1]
    ]
  }));

  inputGroups.forEach((inputs, matrixIndex) => {
    const matrix = matrices[matrixIndex];
    inputs.forEach((input, inputIndex) => {
      const row = Math.floor(inputIndex / 2);
      const column = inputIndex % 2;
      input.value = matrix.entries[row][column].toString();

      input.addEventListener('focus', () => onSelect(matrixIndex));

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
        onSave(matrices, matrixIndex);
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
  });

  return matrices;
}

export { connectMatrixInputs };
