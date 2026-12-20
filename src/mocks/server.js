import { setupServer } from "msw/node";
import { handlers } from "./handlers.js";

// Servidor MSW para Jest: los mismos handlers que usa el navegador.
export const server = setupServer(...handlers);
