// Pruebas de la página de libros (GraphQL + Redux).
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { graphql, HttpResponse } from "msw";
import { server } from "../mocks/server.js";
import Libros from "../pages/Libros.jsx";
import { crearStore } from "../store/index.js";
import { seleccionarGenero } from "../store/filtrosSlice.js";
import { renderConProveedores } from "../test-utils.jsx";

describe("Libros por género (GraphQL)", () => {
  test("carga los géneros y muestra el primero con un máximo de 10 libros", async () => {
    renderConProveedores(<Libros />);
    expect(screen.getByRole("status")).toBeInTheDocument();

    expect(await screen.findByRole("button", { name: "Novela" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("button")).toHaveLength(5);
    expect(await screen.findAllByTestId("tarjeta-libro")).toHaveLength(10);
    expect(screen.getByTestId("resumen-genero")).toHaveTextContent("Mostrando 10 de 12 libros del género Novela");
  });

  test("cada libro muestra sus copias prestadas y disponibles y quién las tiene", async () => {
    renderConProveedores(<Libros />);
    const tarjetas = await screen.findAllByTestId("tarjeta-libro");
    const detectives = tarjetas.find((t) => within(t).queryByText("Los detectives salvajes"));

    expect(within(detectives).getByText("Roberto Bolaño")).toBeInTheDocument();
    expect(within(detectives).getByText(/ISBN 978-956-/)).toBeInTheDocument();
    expect(within(detectives).getByText("Prestadas: 1")).toBeInTheDocument();
    expect(within(detectives).getByText("Disponibles: 0")).toBeInTheDocument();
    expect(within(detectives).getByText("Javiera Soto")).toBeInTheDocument();
  });

  test("al elegir otro género cambia el listado", async () => {
    renderConProveedores(<Libros />);
    await screen.findAllByTestId("tarjeta-libro");

    await userEvent.click(screen.getByRole("button", { name: "Historia" }));
    expect(screen.getByRole("button", { name: "Historia" })).toHaveAttribute("aria-pressed", "true");
    expect(await screen.findByText("Sapiens")).toBeInTheDocument();
    expect(screen.getAllByTestId("tarjeta-libro")).toHaveLength(8);
    expect(screen.getByTestId("resumen-genero")).toHaveTextContent("Mostrando 8 de 8 libros del género Historia");
  });

  test("conserva el género guardado en Redux", async () => {
    const store = crearStore();
    store.dispatch(seleccionarGenero("Fantasía"));
    renderConProveedores(<Libros />, { store });
    expect(await screen.findByText("El hobbit")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Fantasía" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("resumen-genero")).toHaveTextContent("Mostrando 10 de 11 libros del género Fantasía");
  });

  test("muestra el error si falla la consulta de géneros", async () => {
    server.use(graphql.query("Generos", () => HttpResponse.json({ errors: [{ message: "Servicio no disponible" }] })));
    renderConProveedores(<Libros />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Servicio no disponible");
  });

  test("muestra el error si el género no existe", async () => {
    const store = crearStore();
    store.dispatch(seleccionarGenero("Poesía"));
    renderConProveedores(<Libros />, { store });
    expect(await screen.findByRole("alert")).toHaveTextContent('El género "Poesía" no existe');
  });
});
