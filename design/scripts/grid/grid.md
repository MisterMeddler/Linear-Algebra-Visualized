# Grid (Visual Coordinate Plane)

The grid is the core visual feature of the entire application. It serves three
distinct but interconnected purposes:

- To visualize a matrix as the user types into a matrix `<input>` element.
- To provide draggable basis vectors for an alternative, visual input method.
- To animate the three input matrices in sequence.

Each of these functionalities has been separated into its own file
(`rendering.js`, `input.js`, and `animation.js`), with `grid.js` providing
global state and coordinating renders with the rest of the application.

Each code file has its own design document adjacent to this one.
