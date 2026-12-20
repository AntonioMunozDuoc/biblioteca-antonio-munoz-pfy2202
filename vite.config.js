import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import istanbul from "vite-plugin-istanbul";

// En desarrollo la app vive en "/" (Cypress apunta a http://localhost:5173) y el código se instrumenta
// para medir la cobertura de las pruebas E2E. Al compilar (y en preview) usa la ruta del repositorio como base,
// igual que en GitHub Pages, y no se instrumenta nada.
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/biblioteca-antonio-munoz-pfy2202/" : "/",
  plugins: [
    react(),
    istanbul({
      include: "src/*",
      exclude: ["node_modules", "src/__tests__/", "src/test-utils.jsx"],
      extension: [".js", ".jsx"],
      requireEnv: false,
    }),
  ],
  server: { port: 5173, strictPort: true },
}));
