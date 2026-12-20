import { screen } from "@testing-library/react";
import Home from "../pages/Home.jsx";
import NotFound from "../pages/NotFound.jsx";
import { renderConProveedores } from "../test-utils.jsx";

describe("Inicio y 404", () => {
  test("Inicio presenta la biblioteca y enlaza a las dos secciones", () => {
    renderConProveedores(<Home />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Lecturas para Todos");
    expect(screen.getByRole("link", { name: /Usuarios y préstamos/ })).toHaveAttribute("href", "/usuarios");
    expect(screen.getByRole("link", { name: /Libros por género/ })).toHaveAttribute("href", "/libros");
  });

  test("404 avisa y permite volver al inicio", () => {
    renderConProveedores(<NotFound />);
    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Volver al inicio" })).toHaveAttribute("href", "/");
  });
});
