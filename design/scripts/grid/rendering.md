# Grid Rendering

The coordinate plane is rendered on an HTML `<canvas>` element. `rendering.js`
contains all of the low-level rendering math and `<canvas>` API calls.

## Coordination

`rawRenderGrid()` is the high-level function called with all of the
configuration necessary to draw the grid. It clears `<canvas>` and determines
the rendering order (z-index) of each element. Every element of the grid is then
rendered in its own function.

## Grid Lines

Grid lines are the most important part of the linear transformation. They
essentially represent the entire transformed space.

The grid lines are drawn past the initial visible boundaries of the `<canvas>`
because some transformations can scale the grid down. In the initial state, the
grid lines are drawn a full canvas-size past the boundaries in every direction,
as if the visible frame is in the middle of a 3x3 square:

<img src="assets/gridlines.jpg" style="max-width: 500px;">

## Determinant

The determinant of a linear transformation is the factor by which any area is
scaled when it undergoes the transformation.

On the grid, the determinant is represented by a parallelogram drawn between the
basis vectors. (The area of the parallelogram is the determinant of the
transformation.) When the determinant is negative, the parallelogram changes
color.

The parallelogram is drawn between four points: the origin, the ends of the
basis vectors, and the sum of the basis vectors:

<img src="assets/determinant.jpg" style="max-width: 500px;">

## Eigenvectors

The eigenvectors of a linear transformation do not change direction after the
transformation; they are only scaled.

The eigenvectors are drawn as dotted lines, rather than actual vectors, since
eigenvectors represent directions without intrinsic scale.

## Basis Vectors

The basis vectors represent the positions that the fundamental points (1, 0) and
(0, 1) are moved to after the transformation. They are the minimum information
necessary to describe the transformation. They are the columns of the input
matrices.

On the grid, the basis vectors are represented by colored arrows.

The idea behind drawing the arrows is simple: Draw a line from the origin almost
all the way to the tip of the arrow, but stop 10px short to draw the arrowhead.
Then, turn 90&deg; to a back corner of the arrowhead and complete the path
between the base, first back corner, tip, and second back corner.

The math is slightly more complicated, since we have to move a total distance of
10px backward in an arbitrary direction. To achieve this, the original angle is
encoded with sine and cosine, and those values are used to rebuild the same
with a length of exactly 10px:

<img src="assets/arrowhead_base.jpg" style="max-width: 500px;">

To find the arrowhead's back corners, we need to turn 90&deg; and move 5px.
Since perpendicular lines have negative reciprocal slopes, this can be achieved
by using the sine to find the horizontal distance and the negative cosine to
find the vertical distance:

<img src="assets/arrowhead_back_corners.jpg" style="max-width: 500px;">

All of this comes together to form a final arrow that looks consistent at any
length:

<img src="assets/vector.jpg" style="max-width: 500px;">
