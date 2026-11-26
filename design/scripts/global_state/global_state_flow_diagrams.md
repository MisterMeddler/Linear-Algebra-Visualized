# Global State Flow Diagrams

## Matrix Input &rightarrow; Grid

When the user updates a matrix input value, `inputMatrices` is modified and the
change is reflected on the grid via `setGridBasisMatrix()` and `renderGrid()`.

<img src="assets/matrix_input_to_grid.jpg" style="max-width: 500px;">

## Grid &rightarrow; Matrix Input

When the user drags a basis vector, `inputMatrices` is modified and the change
is reflected in the matrix input values via `updateMatrixInputValues()`.

<img src="assets/grid_to_matrix_input.jpg" style="max-width: 500px;">
