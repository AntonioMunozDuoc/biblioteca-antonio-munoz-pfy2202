import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ApolloProvider } from "@apollo/client";
import { Provider } from "react-redux";
import { crearCliente } from "./apollo.js";
import { crearStore } from "./store/index.js";

// Activa desde ya los cambios de React Router v7 (evita los avisos de deprecación en consola).
export const FUTURO_ROUTER = { v7_startTransition: true, v7_relativeSplatPath: true };

// Renderiza con los mismos proveedores que la app: Redux, router en memoria y Apollo Client.
// Cada render usa un store y un cliente nuevos para que las pruebas no compartan estado.
export function renderConProveedores(ui, { ruta = "/", store = crearStore() } = {}) {
  const resultado = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[ruta]} future={FUTURO_ROUTER}>
        <ApolloProvider client={crearCliente()}>{ui}</ApolloProvider>
      </MemoryRouter>
    </Provider>
  );
  return { ...resultado, store };
}

export const USUARIO_CON_PRESTAMOS = {
  id: "1",
  nombre: "Camila Rojas",
  email: "camila.rojas@correo.cl",
  prestamos: [
    { id: "P01", titulo: "Cien años de soledad", autor: "Gabriel García Márquez", isbn: "978-956-1013-1-3", fechaPrestamo: "2026-12-01", fechaDevolucion: "2026-12-22", estado: "activo" },
    { id: "P03", titulo: "El hobbit", autor: "J. R. R. Tolkien", isbn: "978-956-1520-0-0", fechaPrestamo: "2026-10-10", fechaDevolucion: "2026-10-22", estado: "devuelto" },
  ],
};

export const LIBRO_PRESTADO = {
  id: "3",
  titulo: "Los detectives salvajes",
  autor: "Roberto Bolaño",
  isbn: "978-956-1039-3-9",
  copiasTotales: 1,
  copiasPrestadas: 1,
  copiasDisponibles: 0,
  prestamosActivos: [{ id: "P07", usuario: "Javiera Soto", fechaPrestamo: "2026-12-08", fechaDevolucion: "2026-12-29" }],
};

export const LIBRO_LIBRE = { ...LIBRO_PRESTADO, id: "4", titulo: "Pedro Páramo", copiasTotales: 2, copiasPrestadas: 0, copiasDisponibles: 2, prestamosActivos: [] };
