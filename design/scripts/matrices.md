# Matrix Input Handling

## Overview

The three 2x2 matrix inputs are the typing-based interface to `inputMatrices`.
Data flows in both directions and must stay in sync:

- Typing a valid entry writes it into the active matrix and re-renders the
  grid.
- Changing the matrices anywhere else (dragging a basis vector, pressing
  Reset) calls `updateMatrixInputValues()` to write the values back into the
  `<input>` elements.

The 12 inputs are collected in order by `index.js` into `matrixInputElements`,
and an input's position is derived from its index in that list:
`floor(index / 4)` is the matrix, `floor(index % 4 / 2)` the row, and
`index % 2` the column. `setup.js` uses this to write typed values into
`inputMatrices`; `update.js` uses it to read them back out.

## Files

### `setup.js`

Holds the event handlers that `index.js` attaches to every matrix input, plus
`setInitialMatrixInputValues()`, which fills the inputs with the identity
pattern on load (the matrices themselves start as identity in
`global_state.js`).

Focusing an input stops the animation if it is playing, selects that input's
matrix (`setActiveInputMatrixIndex()`), highlights its panel via the `active`
class, and shows it on the grid. On every input event the text is parsed with
`parseEntry()`: valid values are saved and the grid re-rendered (unless the
animation is playing), while invalid values set `aria-invalid` and show the
parse error in `inputErrorElement` without changing the saved matrix. Enter is
blocked in the keydown handler; values are committed as the user types.

### `update.js`

Provides `updateMatrixInputValues()`, the reverse direction of typing: it
copies every entry of `inputMatrices` into the matching `<input>` element.
It is called after a basis vector drag (`scripts/grid/input.js`) and by the
Reset button (`scripts/buttons.js`).
