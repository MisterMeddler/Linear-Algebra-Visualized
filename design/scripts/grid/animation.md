# Grid Animation

When the user clicks the Animate button, the three linear transformations are
smoothly animated in sequence. In the code, this process can be started and
stopped at any time.

## Public API

The `startAnimation()` function starts the animation based on the current state
of the input matrices. It requires no arguments.

The `stopAnimation()` function stops the animation if it's playing. Since the
grid displays the last frame of the animation even after it finishes, this
function also sets the grid back to the active input matrix.

## Internal Implementation

Animation in web applications is most robustly handled by the
`window.requestAnimationFrame()` function. This function schedules a callback
for the next available frame, providing it with a timestamp that can be used to
track animation progress. At the end of the scheduled function,
`window.requestAnimationFrame()` can be called again to schedule the next frame.
`window.cancelAnimationFrame()` can be called at any time to stop this process
from the outside.

In this application, `startAnimation()` starts the animation chain, and
`stopAnimation()` cancels it.

Within the `animate()` function itself, the timestamp is compared with the
timestamp of the first animation frame to determine how much time has passed.
That time is converted into a `t` value between 0 and 3, which represents
progress along the first, second, and third matrices.

For every frame, the `t` value is used to determine which matrix to animate
*from* and which matrix we're animating *to*. Then, a simple linear
interpolation is used to find points between those two matrices. The grid is
rendered based on those interpolated values.
