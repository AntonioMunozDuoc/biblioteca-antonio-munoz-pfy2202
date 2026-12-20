import { render, screen } from "@testing-library/react";
import LibroCard from "../components/LibroCard.jsx";
import { LIBRO_LIBRE, LIBRO_PRESTADO } from "../test-utils.jsx";

describe("LibroCard", () => {
  test("muestra los datos del libro, sus copias y a quién está prestado", () => {
    render(<LibroCard libro={LIBRO_PRESTADO} />);
    expect(screen.getByRole("heading", { name: "Los detectives salvajes" })).toBeInTheDocument();
    expect(screen.getByText("Roberto Bolaño")).toBeInTheDocument();
    expect(screen.getByText("ISBN 978-956-1039-3-9")).toBeInTheDocument();
    expect(screen.getByText("Prestadas: 1")).toBeInTheDocument();
    expect(screen.getByText("Disponibles: 0")).toHaveClass("bg-red-100");
    expect(screen.getByText("1 copia en total")).toBeInTheDocument();
    expect(screen.getByText("Javiera Soto")).toBeInTheDocument();
    expect(screen.getByText(/desde el 08\/12\/2026, devuelve el 29\/12\/2026/)).toBeInTheDocument();
  });

  test("si hay copias libres las marca como disponibles y no lista usuarios", () => {
    render(<LibroCard libro={LIBRO_LIBRE} />);
    expect(screen.getByText("Prestadas: 0")).toBeInTheDocument();
    expect(screen.getByText("Disponibles: 2")).toHaveClass("bg-teal-100");
    expect(screen.getByText("2 copias en total")).toBeInTheDocument();
    expect(screen.getByText("Ninguna copia prestada.")).toBeInTheDocument();
  });
});
