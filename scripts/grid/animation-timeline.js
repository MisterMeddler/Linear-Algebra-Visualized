import { lerpColor, MATRIX_COLORS } from '../matrices/colors.js';

const TRANSFORMATION_MS = 1500;
const PAUSE_MS = 600;
const STAGE_COLORS = [MATRIX_COLORS[0], '#009E73', '#D55E00'];

/**
 * Figure out which matrix is moving, how far along it is, and the line color
 * pauses just hold p at 1 for the stage that just finished
 * @param {number} elapsed ms since the animation started
 * @param {number} count how many matrices there are
 */
function getAnimationStage(elapsed, count) {
  const stageLength = TRANSFORMATION_MS + PAUSE_MS;
  const duration = count * stageLength - PAUSE_MS;
  const clamped = Math.min(Math.max(elapsed, 0), duration);
  const n = Math.min(Math.floor(clamped / stageLength), count - 1);
  const p = Math.min((clamped - n * stageLength) / TRANSFORMATION_MS, 1);
  // the first stage stays the first matrix's color
  const color = lerpColor(STAGE_COLORS[Math.max(0, n - 1)], STAGE_COLORS[n], p);
  return { n, p, color, progress: clamped / duration };
}

export { getAnimationStage };
