import { render, screen } from "@testing-library/react";
import Estado from "../components/Estado.jsx";

describe("Estado", () => {
  test("muestra el indicador de carga", () => {
    render(<Estado loading>contenido</Estado>);
    expect(screen.getByRole("status")).toHaveTextContent("Cargando...");
    expect(screen.queryByText("contenido")).not.toBeInTheDocument();
  });

  test("muestra el error", () => {
    render(<Estado error="Algo falló">contenido</Estado>);
    expect(screen.getByRole("alert")).toHaveTextContent("Algo falló");
  });

  test("muestra el contenido cuando todo está listo", () => {
    render(<Estado>contenido</Estado>);
    expect(screen.getByText("contenido")).toBeInTheDocument();
  });
});
