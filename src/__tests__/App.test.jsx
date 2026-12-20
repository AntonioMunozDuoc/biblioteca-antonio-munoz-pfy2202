// Flujo completo entre páginas con Router + Redux + REST + GraphQL.
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App.jsx";
import { renderConProveedores } from "../test-utils.jsx";

describe("App", () => {
  test("navega entre inicio, usuarios y libros", async () => {
    renderConProveedores(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Lecturas para Todos");

    await userEvent.click(screen.getByRole("link", { name: "Usuarios y préstamos" }));
    expect(await screen.findByRole("heading", { name: "Camila Rojas" })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("link", { name: "Libros por género" }));
    expect(await screen.findByText("Cien años de soledad")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Libros por género" })).toBeInTheDocument();
  });

  test("el filtro de género se conserva al cambiar de página", async () => {
    renderConProveedores(<App />, { ruta: "/libros" });
    await userEvent.click(await screen.findByRole("button", { name: "Misterio" }));
    expect(await screen.findByText("Diez negritos")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("link", { name: "Inicio" }));
    await userEvent.click(screen.getByRole("link", { name: "Libros por género" }));
    expect(await screen.findByRole("button", { name: "Misterio" })).toHaveAttribute("aria-pressed", "true");
  });

  test("una ruta inválida muestra la página 404", () => {
    renderConProveedores(<App />, { ruta: "/no-existe" });
    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
  });
});
