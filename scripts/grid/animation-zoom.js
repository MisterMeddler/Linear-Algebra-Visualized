// how many units fit when zooming out, and the smaller padded fit when zooming back in
const FIT = 4;
const PADDED_FIT = 3.5;
const ZOOM_IN_DELAY = 750;
const ZOOM_IN_SPEED = 300;

/**
 * Keep animated basis vectors in view while letting the grid zoom back in gradually
 */
function createAnimationZoom() {
  let scale = 1;
  /** @type {number | null} */
  let zoomInSince = null;
  // the zoom in branch can't run on the first frame so these always get set first
  let lastTime = 0;
  let lastCoordinate = 0;

  /**
   * @param {import('mathjs').Matrix} matrix
   * @param {number} timestamp
   */
  function update(matrix, timestamp) {
    const largestCoordinate = Math.max(
      Math.abs(matrix.get([0, 0])), Math.abs(matrix.get([0, 1])),
      Math.abs(matrix.get([1, 0])), Math.abs(matrix.get([1, 1]))
    );
    const target = Math.min(1, FIT / largestCoordinate);
    const zoomInTarget = Math.min(1, PADDED_FIT / largestCoordinate);

    if (target < scale) {
      scale = target;
      zoomInSince = null;
    } else if (zoomInTarget > scale) {
      // Wait again if the vectors start growing
      if (zoomInSince === null || largestCoordinate > lastCoordinate) {
        zoomInSince = timestamp;
      }
      const elapsed = Math.max(0, timestamp - Math.max(zoomInSince + ZOOM_IN_DELAY, lastTime));
      scale += (zoomInTarget - scale) * (1 - Math.exp(-elapsed / ZOOM_IN_SPEED));
      if (zoomInTarget - scale < 0.0001) {
        scale = zoomInTarget;
        zoomInSince = null;
      }
    } else {
      zoomInSince = null;
    }

    lastTime = timestamp;
    lastCoordinate = largestCoordinate;
    return { scale, target: zoomInTarget, settled: scale >= zoomInTarget };
  }

  return { update };
}

export { createAnimationZoom };
