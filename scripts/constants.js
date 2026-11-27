/**
 * Values closer to zero than this are treated as zero. Rounding errors in floating-point math
 * leave tiny leftovers, such as 0.0000000000000001, where the true answer is 0.
 */
const ZERO_TOLERANCE = 0.001;

/**
 * The largest and smallest numbers a user can type into a matrix input. Matches the visible grid,
 * which shows [-5, 5] on each axis.
 */
const MAX_INPUT_VALUE = 5.0;
const MIN_INPUT_VALUE = -5.0;

/**
 * The number of decimal places a dragged basis vector is rounded to. Keeps the values shown in the
 * matrix inputs short and makes them exactly the values used in calculations.
 */
const DRAG_DECIMAL_PLACES = 2;

/**
 * The spacing that dragged basis vectors snap to when snapping is turned on. Divides
 * MAX_INPUT_VALUE evenly, so the edge of the input range is always a snap point.
 */
const SNAP_INTERVAL = 0.5;

export { ZERO_TOLERANCE, MAX_INPUT_VALUE, MIN_INPUT_VALUE, DRAG_DECIMAL_PLACES, SNAP_INTERVAL };
