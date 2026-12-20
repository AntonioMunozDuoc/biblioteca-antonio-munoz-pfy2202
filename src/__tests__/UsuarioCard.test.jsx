import { render, screen, within } from "@testing-library/react";
import UsuarioCard from "../components/UsuarioCard.jsx";
import { USUARIO_CON_PRESTAMOS } from "../test-utils.jsx";

describe("UsuarioCard", () => {
  test("muestra el usuario y los datos de cada libro prestado", () => {
    render(<UsuarioCard usuario={USUARIO_CON_PRESTAMOS} />);
    expect(screen.getByRole("heading", { name: "Camila Rojas" })).toBeInTheDocument();
    expect(screen.getByText("1 préstamo activo")).toBeInTheDocument();

    const filas = within(screen.getByRole("table")).getAllByRole("row");
    expect(filas).toHaveLength(3); // Encabezado + 2 préstamos.
    expect(within(filas[1]).getByText("Cien años de soledad")).toBeInTheDocument();
    expect(within(filas[1]).getByText("Gabriel García Márquez")).toBeInTheDocument();
    expect(within(filas[1]).getByText("978-956-1013-1-3")).toBeInTheDocument();
    expect(within(filas[1]).getByText("01/12/2026")).toBeInTheDocument();
    expect(within(filas[1]).getByText("22/12/2026")).toBeInTheDocument();
    expect(within(filas[1]).getByText("Prestado")).toBeInTheDocument();
    expect(within(filas[2]).getByText("Devuelto")).toBeInTheDocument();
  });

  test("usa el plural cuando hay varios préstamos activos", () => {
    const dos = { ...USUARIO_CON_PRESTAMOS, prestamos: USUARIO_CON_PRESTAMOS.prestamos.map((p) => ({ ...p, estado: "activo" })) };
    render(<UsuarioCard usuario={dos} />);
    expect(screen.getByText("2 préstamos activos")).toBeInTheDocument();
  });

  test("avisa cuando el usuario no tiene préstamos", () => {
    render(<UsuarioCard usuario={{ ...USUARIO_CON_PRESTAMOS, prestamos: [] }} />);
    expect(screen.getByText("Este usuario aún no ha pedido libros en préstamo.")).toBeInTheDocument();
    expect(screen.getByText("0 préstamos activos")).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });
});
