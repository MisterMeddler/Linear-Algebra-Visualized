// AI Disclosure: Google AI was used to understand how to create a mathjs math object correctly.
// The problem: We dynamically create the mathjs math object at runtime using the <script> tag in index.html.
// Then we use mathjs.d.ts to tell our IDE what we mean everytime we use the math object.
// However, Node (what's running our tests) doesn't have a browser, and never reads index.html.
// So it doesn't have a math object.
// The solution: build a math object from mathjs and make it global before any test runs. See the node
// script for the new --import command.

import { create, all } from 'mathjs';

Object.assign(globalThis, { math: create(all) });

// create(all) builds the full mathjs object, the same one the browser gets as 'math'.
// { math: ... } wraps it in a small object with one property named 'math'.
// Object.assign copies that property onto globalThis, which makes 'math' a global name.
// (globalThis.math = ... does the same thing, but VS Code flags it because of how
// types/mathjs.d.ts declares 'math'.)
