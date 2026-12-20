import js from "@eslint/js";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

export default [
  { ignores: ["dist", "coverage", "coverage-e2e", ".nyc_output", "public", "node_modules", ".github"] },
  { settings: { react: { version: "18.3" } } },
  js.configs.recommended,
  react.configs.flat.recommended,
  react.configs.flat["jsx-runtime"],
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: { ecmaVersion: "latest", sourceType: "module", globals: { ...globals.browser } },
    plugins: { "react-hooks": reactHooks },
    rules: {
      // Reglas de hooks: dependencias completas en useEffect/useMemo.
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      // Reglas propias del proyecto.
      eqeqeq: "error",
      "no-var": "error",
      "prefer-const": "error",
      "no-console": "warn",
      "no-unused-vars": ["error", { argsIgnorePattern: "^_", ignoreRestSiblings: true }],
      // El proyecto no usa PropTypes.
      "react/prop-types": "off",
    },
  },
  // Pruebas unitarias: globals de Jest.
  { files: ["src/**/*.test.{js,jsx}", "jest.setup.js"], languageOptions: { globals: { ...globals.jest } } },
  // Pruebas E2E: globals de Cypress (cy, Cypress) y de Mocha (describe, it).
  { files: ["cypress/**/*.js", "cypress.config.js"], languageOptions: { globals: { ...globals.mocha, ...globals.node, cy: "readonly", Cypress: "readonly" } } },
  // Archivos de configuración: Node (y CommonJS en los .cjs).
  { files: ["*.config.js", "**/*.cjs"], languageOptions: { globals: { ...globals.node } } },
  { files: ["**/*.cjs"], languageOptions: { sourceType: "commonjs" } },
];
