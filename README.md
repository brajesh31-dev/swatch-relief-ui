# Swatch Relief UI

A spatial palette workbench that connects four independently usable browser-native components. Select a pigment tile, glaze the sample vessel under adjusted studio light, preview a harmony, then pin and export original colors as hex or CSS variables. Lighting never changes saved pigment values.

- [Pigment Deck](./pigment-deck/): lift and select an original relief tile.
- [Studio Light](./studio-light/): glaze the vessel and move from cool to warm light.
- [Harmony Picker](./harmony-picker/): calculate related pigments from an active or pinned reference.
- [Palette Tray](./palette-tray/): pin up to four pigments, remove them, and export the original values.

[Live workbench](https://brajesh31-dev.github.io/swatch-relief-ui/) · [API](docs/API.md) · [Workbench guide](docs/WORKBENCH.md) · [LLM index](llms.txt)

## Use one component

Serve its folder and open its `index.html`, or include that folder's `index.js` as a module and add its custom tag. No other component or runtime dependency is required. For example:

```html
<script type="module" src="./pigment-deck/index.js"></script>
<swatch-pigment-deck></swatch-pigment-deck>
```

To verify and create all four separate scoped tarballs run `npm run pack:components`. Install just the local archive you need in a different project, for example:

```sh
npm install --offline --ignore-scripts /path/to/brajesh31-dev-swatch-relief-ui-pigment-deck-1.0.0.tgz
```

Use `import "@brajesh31-dev/swatch-relief-ui-pigment-deck"` with your bundler. Keep the colocated stylesheet URL available, or serve the installed folder unchanged. This registers only `swatch-pigment-deck`. Local tarballs and Pages downloads do not imply public npm publication.

## Workbench, API and compatibility

Serve the checkout with `python3 -m http.server 8080`. The root gallery composes the four features, rather than copying it into every demo. The original `swatch-relief-ui` root math exports remain unchanged; `swatch-relief-ui/workbench` registers the four controls. GitHub Pages preserves legacy paths through generated compatibility files, with no checked-in root `src/`.

Run `npm run check`, `npm run pack:components`, `npm run build:pages`, and `npm run test:browser` before a release. Native keyboard labels, reduced motion, and clipboard fallback are built in.

Original artwork and UI · MIT © 2026 Brajesh Kumar.
