// Pruebas de la página de usuarios (REST + Redux).
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server.js";
import Usuarios from "../pages/Usuarios.jsx";
import { crearStore } from "../store/index.js";
import { buscarUsuario } from "../store/filtrosSlice.js";
import { renderConProveedores } from "../test-utils.jsx";

describe("Usuarios (REST)", () => {
  test("muestra la carga y luego los 13 usuarios con sus libros", async () => {
    renderConProveedores(<Usuarios />);
    expect(screen.getByRole("status")).toBeInTheDocument();

    const tarjetas = await screen.findAllByTestId("tarjeta-usuario");
    expect(tarjetas).toHaveLength(13);
    expect(within(tarjetas[0]).getByRole("heading", { name: "Camila Rojas" })).toBeInTheDocument();
    expect(within(tarjetas[0]).getByText("Cien años de soledad")).toBeInTheDocument();
    expect(within(tarjetas[0]).getByText("01/12/2026")).toBeInTheDocument();
  });

  test("busca usuarios por nombre y avisa si no hay coincidencias", async () => {
    renderConProveedores(<Usuarios />);
    await screen.findAllByTestId("tarjeta-usuario");

    await userEvent.type(screen.getByRole("searchbox", { name: "Buscar usuario" }), "valentina");
    expect(screen.getAllByTestId("tarjeta-usuario")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "Valentina Araya" })).toBeInTheDocument();

    await userEvent.clear(screen.getByRole("searchbox"));
    await userEvent.type(screen.getByRole("searchbox"), "zzz");
    expect(screen.queryAllByTestId("tarjeta-usuario")).toHaveLength(0);
    expect(screen.getByText("Ningún usuario coincide con tu búsqueda.")).toBeInTheDocument();
  });

  test("conserva la búsqueda guardada en Redux", async () => {
    const store = crearStore();
    store.dispatch(buscarUsuario("ignacio"));
    renderConProveedores(<Usuarios />, { store });
    expect(await screen.findByRole("heading", { name: "Ignacio Sepúlveda" })).toBeInTheDocument();
    expect(screen.getByRole("searchbox")).toHaveValue("ignacio");
    expect(screen.getByText("Este usuario aún no ha pedido libros en préstamo.")).toBeInTheDocument();
  });

  test("muestra el error cuando el servidor falla", async () => {
    server.use(http.get("/api/usuarios", () => new HttpResponse(null, { status: 500 })));
    renderConProveedores(<Usuarios />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Error del servidor (500).");
  });
});
