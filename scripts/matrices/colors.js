// keep these in sync with --matrix-1/2/3 in styles.css
const MATRIX_COLORS = ['#E69F00', '#0072B2', '#CC79A7'];

/**
 * @param {string} from
 * @param {string} to
 * @param {number} t
 */
function lerpColor(from, to, t) {
  if (t === 0) return from;
  if (t === 1) return to;
  return `color-mix(in oklab, ${from} ${(1 - t) * 100}%, ${to})`;
}

function supportsOklabMixing() {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) return false;
  context.strokeStyle = '#000000';
  context.strokeStyle = 'color-mix(in oklab, red, blue)';
  return context.strokeStyle !== '#000000';
}

export { MATRIX_COLORS, lerpColor, supportsOklabMixing };
