module.exports = {
  // jest-fixed-jsdom entrega fetch, Response y TextEncoder que MSW 2 necesita dentro de jsdom.
  testEnvironment: "jest-fixed-jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  transform: { "^.+\\.[jt]sx?$": "babel-jest" },
  testPathIgnorePatterns: ["/node_modules/", "/cypress/"],
  // Se mide todo src/ salvo el punto de entrada, el worker del navegador y los utilitarios de prueba.
  collectCoverageFrom: ["src/**/*.{js,jsx}", "!src/main.jsx", "!src/mocks/browser.js", "!src/mocks/server.js", "!src/test-utils.jsx"],
  coverageReporters: ["text", "lcov"],
  coverageThreshold: { global: { statements: 70, functions: 70, lines: 70 } },
};
