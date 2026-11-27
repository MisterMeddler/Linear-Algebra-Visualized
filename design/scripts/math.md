# Math

`math.js` includes pure, mathematical utility functions that have no knowledge
of the rest of the application. They are used across the application.

- `identityMatrix()`: A convenience wrapper around `math.identity()`. Converts
  the result into the `Matrix` type used in the rest of the application.
- `realEigenvectors()`: A wrapper around `math.eigs()` that normalizes the
  eigenvectors and discards complex-valued ones.
- `isScalingMatrix()`: Checks whether a given matrix has no scaling or
  rotational effects. Used to identify matrices that have infinitely many
  eigenvectors.
- `lerp()`: Finds a value between two points, moving linearly between them. Used
  for grid animation.
- `clamp()`: Keeps a value bounded on an interval. Used to keep grid input
  in bounds.
- `roundToDecimals()`: Rounds a value to the given number of decimal places.
- `snapToInterval()`: Rounds a value to the nearest multiple of a given number.
  Used for snap-to-grid functionality.
