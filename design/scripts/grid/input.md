# Grid Input

One way for the user to input transformations is by dragging the basis vectors
on the grid to the desired position. The code to achieve this is divided into
three sections, for handling the down-click, the drag, and the up-click.

## State

This system holds one internal state variable to track which column the user is
currently dragging. This allows for consistent dragging even when the user drags
one vector on top of another.

## The Down-Click

When the user clicks on the `<canvas>`, their mouse position is tracked and
compared with the position of both basis vectors. The mouse and vector positions
are converted into the same canvas-pixel scale so that distance can be easily
measured. If the distance to a basis vector is below click threshold, that
vector is selected (via the state) and an event listener is set to track mouse
movement.

## The Drag

Every time the mouse moves in the drag state, the new mouse position is
converted into the coordinate space. If snap-to-grid is enabled, that position
is then adjusted to the nearest round value. Finally, the position is saved into
the global matrix state, the matrix `<input>` element's values are updated, and
the new grid is rendered.

## The Up-Click

When the user lets go of the basis vector, the application stops tracking drags
and the internal state is reset, ready to start the process over again.
