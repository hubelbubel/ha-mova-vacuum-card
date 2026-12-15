// Baut Karte und Seitenleiste zu einer Datei, die die Integration ausliefert.
import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";

export default {
  input: "src/main.ts",
  output: { file: "../custom_components/mova_cockpit/frontend/mova.js", format: "es", sourcemap: false },
  plugins: [resolve(), typescript(), terser({ format: { comments: false } })],
};
