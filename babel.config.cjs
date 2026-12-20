// Babel solo se usa en Jest (Vite compila el código con esbuild).
module.exports = {
  presets: [["@babel/preset-env", { targets: { node: "current" } }], ["@babel/preset-react", { runtime: "automatic" }]],
};
