// This file is only here to configure the VS Code development environment; it has no effect at
// runtime.
//
// Since mathjs is loaded dynamically at runtime rather than packaged with the application (see
// the `<script>`s in `index.html`), it has no type checking by default. To allow type visibility
// in an IDE, mathjs is an npm development dependency. In this file, the `MathJsInstance` type is
// mapped to the global `math` object, which is used throughout the code.
//
// Type names (such as `Matrix`) must still be imported per-file with:
// ```js
// /** @import { Matrix } from 'mathjs' */
// ```
//
// ChatGPT and Google AI Mode helped with figuring out the MathJS configuration.

// Import `MathJSInstance` from the local copy of mathjs (in `node_modules`).
import type { MathJsInstance } from 'mathjs';

// Declare the type of the global `math` object.
declare global {
  const math: MathJsInstance;
}
