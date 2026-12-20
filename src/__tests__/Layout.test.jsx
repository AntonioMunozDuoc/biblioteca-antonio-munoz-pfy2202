import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import { renderConProveedores } from "../test-utils.jsx";

describe("Layout", () => {
  test("muestra el menú, el contenido de la ruta y el pie", () => {
    renderConProveedores(
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<p>Contenido de la página</p>} />
        </Route>
      </Routes>
    );
    const menu = screen.getByRole("navigation", { name: "Menú principal" });
    expect(menu).toHaveTextContent("Lecturas para Todos");
    expect(screen.getByRole("link", { name: "Inicio" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Usuarios y préstamos" })).toHaveAttribute("href", "/usuarios");
    expect(screen.getByRole("link", { name: "Libros por género" })).toHaveAttribute("href", "/libros");
    expect(screen.getByText("Contenido de la página")).toBeInTheDocument();
    expect(screen.getByText(/Desarrollo Frontend II \(PFY2202\)/)).toBeInTheDocument();
  });

  test("resalta el enlace de la página actual", () => {
    renderConProveedores(
      <Routes>
        <Route element={<Layout />}>
          <Route path="/usuarios" element={<p>Usuarios</p>} />
        </Route>
      </Routes>,
      { ruta: "/usuarios" }
    );
    expect(screen.getByRole("link", { name: "Usuarios y préstamos" })).toHaveClass("bg-white/20");
    expect(screen.getByRole("link", { name: "Inicio" })).not.toHaveClass("bg-white/20");
  });
});
