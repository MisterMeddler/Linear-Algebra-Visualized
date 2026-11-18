/**
 * Values closer to zero than this are treated as zero. Rounding errors in floating-point math
 * leave tiny leftovers, such as 0.0000000000000001, where the true answer is 0.
 */
const ZERO_TOLERANCE = 0.001;

export { ZERO_TOLERANCE };
