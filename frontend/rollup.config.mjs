// Baut Karte und Seitenleiste zu je einer Datei, die die Integration ausliefert.
import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";

const build = (input, file) => ({
  input,
  output: { file: `../custom_components/mova_vacuum_card/frontend/${file}`, format: "es", sourcemap: false },
  plugins: [resolve(), typescript(), terser({ format: { comments: false } })],
});

export default [build("src/mova-vacuum-card.ts", "mova-vacuum-card.js"), build("src/mova-vacuum-panel.ts", "mova-vacuum-panel.js")];
