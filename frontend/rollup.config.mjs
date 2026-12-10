// Baut die Karte zu einer Datei, die die Integration ausliefert.
import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";

export default {
  input: "src/mova-vacuum-card.ts",
  output: {
    file: "../custom_components/mova_vacuum_card/frontend/mova-vacuum-card.js",
    format: "es",
    sourcemap: false,
  },
  plugins: [resolve(), typescript(), terser({ format: { comments: false } })],
};
