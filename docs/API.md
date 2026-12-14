# Component API

Load just a component's `index.js` or its individually packed npm-format package. Each custom element attaches its own shadow stylesheet and registers only its own tag. Events bubble and cross the shadow boundary.

| Element | Properties and methods | User events |
| --- | --- | --- |
| `swatch-pigment-deck` | `pigments`: 1–24 `{label, hex}` objects; read-only `pigment`; `choose(index, notify=false)` | `swatch-select`: `{label,hex,index,direction}`, with direction −1, 0, or +1 |
| `swatch-studio-light` | `color`; `temperature` (−100…100); `setPigment(hex, direction=0)`; read-only `glaze` | `swatch-light`: `{temperature,pigment,glaze}` |
| `swatch-harmony-picker` | `color`; `rule` (analogous, complement, triad, split); read-only `colors` | `swatch-harmony`: `{color,rule,colors}` |
| `swatch-palette-tray` | Set `selected={label,hex}`; read-only `pins`; `pin(item)`, `remove(hex)`, `clear()`, `serialize("plain" or "css")` | `swatch-palette`: `{pins}` after successful changes only |

Values use six-digit RGB hex notation. Output and pin arrays are snapshots, not the internal arrays. Root import `swatch-relief-ui` preserves `RULES`, `parseHex`, `rgbToHsl`, `hslToHex`, `palette`, `mixLight`, and `cssPalette` without registering DOM elements.

The previous Pages script paths `/src/pigment.js` and `/src/studio.js` are generated aliases to `/pigment-core.js` and `/workbench.js`. The old immutable release tag remains unchanged. The `studio.js` alias is a workbench controller, not a component API.
