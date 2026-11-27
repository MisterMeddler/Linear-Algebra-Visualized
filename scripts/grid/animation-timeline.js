const TRANSFORMATION_MS = 1500;
const PAUSE_MS = 600;

/**
 * Figure out which matrix is moving and how far along it is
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
  return { n, p, progress: clamped / duration };
}

export { getAnimationStage };
