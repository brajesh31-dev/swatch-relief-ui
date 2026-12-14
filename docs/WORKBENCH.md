# Swatch Relief workbench

The page has a keyboard-operable radiogroup with wrapping arrow navigation and Home/End. Pin up to four actual colors; labels show the exact hex, independent of the rendered light. The first anchor supplies the reference for analogous, complementary, split complement, and triadic suggestions. The output is deterministic and does not assert formal color accessibility or perceive spectral paint interactions.

Use the studio light control to compare the same pigment under warm, neutral, and cool illumination. It does not change the stored values. The resulting palette can be copied as plain hex values or CSS custom properties. If clipboard access is unavailable, the text is selected in an accessible field to copy manually. No local storage or network persistence is used.

Reduced-motion disables tile and vessel transitions only; selection and exports stay functional. Core implementation is exported from `src/pigment.js`: `parseHex`, `rgbToHsl`, `hslToHex`, `palette`, `mixLight`, and `cssPalette`.
