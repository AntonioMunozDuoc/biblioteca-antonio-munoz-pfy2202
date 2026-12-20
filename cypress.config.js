import { defineConfig } from "cypress";
import codeCoverageTask from "@cypress/code-coverage/task.js";

// Las pruebas E2E corren contra la app levantada con `npm run dev` (MSW responde en el navegador).
// @cypress/code-coverage recoge la cobertura que genera vite-plugin-istanbul (ver vite.config.js).
export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    video: false,
    supportFile: "cypress/support/e2e.js",
    setupNodeEvents(on, config) {
      codeCoverageTask(on, config);
      return config;
    },
  },
});
