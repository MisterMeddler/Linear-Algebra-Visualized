# Global State

## Overview

This application has two input and output interfaces (the matrix inputs and the
coordinate plane) that need to stay in sync at all times. As often as possible,
state is kept internal to a file and only managed through public methods.
However, some state must be shared and available to the entire application. When
globally shared state is necessary, this is the general protocol:

- Define a modifiable variable.
- Provide an interface that allows consumers to modify the variable *only in the
  ways that are actually used*.
  - For example, the boolean `showDeterminant` is only ever read and toggled, so
    a direct setter is not provided.
- Provide a unified way to update the necessary visual elements whenever state
  changes.
  - For example, `updateMatrixInputValues()` can be used after updating
    `inputMatrices` to reflect the change in the `<input>` elements.

## Applications

Globally accessible and modifiable state is only defined in two places:
`global_state.js` and `grid.js`. The details of each follow.

### `global_state.js`

- `inputMatrices` stores the three user-input matrices. The matrices can be
  modified arbitrarily. When they are modified via the matrix input,
  `renderGrid()` updates the coordinate plane to match. When they are modified
  via the grid, `updateMatrixInputValues()` updates the `<input>` elements to
  match.
- `activeInputMatrixIndex` is the index of the currently-selected matrix. It is
  updated when the user clicks on a matrix, after which `renderGrid()` updates
  the coordinate plane.
- `animationPlaying` is true if the animation is active. It is controlled
  through the button event callback `onAnimateButtonClick()`.

### `grid.js`

State that is specific to grid rendering is held in `grid.js`. `basisMatrix`,
`showDeterminant`, and `showEigenvectors` determine what the grid looks like,
and `renderGrid()` is used to actually draw the current state on the `<canvas>`
element. This distinction is very important because it means that *changing one
setting and updating the grid requires no knowledge of the matrix that is
currently displayed*. This allows easy configuration changes during and after
the animation, when the currently-shown matrix is otherwise hard to discern.
