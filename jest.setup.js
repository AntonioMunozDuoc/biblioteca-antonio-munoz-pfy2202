import "@testing-library/jest-dom";
import { configure } from "@testing-library/react";
import { server } from "./src/mocks/server.js";

// Los mocks responden con retraso simulado (hasta 600 ms), así que se amplía el tiempo de espera de findBy*.
configure({ asyncUtilTimeout: 3000 });

// MSW intercepta todas las llamadas REST y GraphQL; una llamada sin handler hace fallar la prueba.
beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
