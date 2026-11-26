# Math

`math.js` includes pure, mathematical utility functions that know nothing of the
application.

- `identityMatrix()`: A convenience wrapper around `math.identity()`. Converts
  the result into the `Matrix` type used in the rest of the application.
- `realEigenvectors()`: A wrapper around `math.eigs()` that normalizes the
  eigenvectors and discards complex-valued ones.
- `isScalingMatrix()`: Checks whether a given matrix has no scaling or
  rotational effects. Used to identify matrices that have infinitely many
  eigenvectors.
- `lerp()`: Finds a value between two points, moving linearly between them. Used
  for grid animation.
