# Types

Even though JavaScript does not have static typing, we believe that type
checking is essential for the readability and maintainability of code. We use
Visual Studio Code's built-in JavaScript type checker combined with JSDoc
comments to ensure consistent typing.

## Math.js

We use [math.js](https://mathjs.org/) for many mathematical calculations.
However, since this is a browser application rather than a Node.js back-end
application, Node.js cannot load the library directly. Instead, we fetchh it
with [UNPKG](https://unpkg.com/) (see the `<script>` tags in  `index.html`).

Although fetching the library works for the code, the IDE is not able to provide
type support through that alone. To support the development environment, we add
`mathjs` as a development dependency of the Node.js package (see `package.json`)
and globally assign the correct type to the `math` object (see `mathjs.d.ts`),
which at runtime is actually loaded by the UNPKG script.
