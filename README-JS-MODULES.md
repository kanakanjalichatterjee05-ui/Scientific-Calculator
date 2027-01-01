# MATHNOVA JavaScript modules

These files are designed for the Part 2 `index.html` and CSS structure supplied in the MATHNOVA PDF.

## Install
1. Keep the existing `index.html` at the project root.
2. Keep the five CSS files in `css/`.
3. Copy this ZIP's `js/` folder into the project root.
4. Check that the script tags in `index.html` load the files in this order:
   mathematical-engine.js, expression-parser.js, calculator.js, verification.js,
   equation-solver.js, graph-engine.js, learning-engine.js, creativity-engine.js,
   engineering-math.js, history.js, settings.js, ui-controller.js, app.js.
5. Open the site with an internet connection because the math libraries are loaded from CDNs.

## Important scope notes
- The frontend solver supports basic linear systems and limited one-variable polynomial roots through the installed Nerdamer build. It does not claim to solve arbitrary nonlinear systems.
- Multivariable nonlinear solving is marked unsupported unless the solver returns a complete candidate and verification succeeds.
- Numerical integration and limits are estimates, not exact symbolic results.
- Graph intersection reporting is not implemented in this frontend package; the graph itself is interactive.
- The six Creativity Studio sections provide interactive idea prompts, method suggestions, perspectives, and exploration checklists. They are not an AI model and do not invent proven solutions.
- Laplace and Fourier transforms remain future backend features.
- LocalStorage is browser-local and is not cloud sync.

## CDN note
The HTML snippet in the supplied PDF appears to contain a line break inside the Plotly package URL (`plotly.js-dist-min`). Make sure the actual `src` is one uninterrupted URL:
`https://cdn.jsdelivr.net/npm/plotly.js-dist-min@2.35.2/plotly.min.js`

Test all scripts in a browser console before publishing.
