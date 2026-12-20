// Pruebas del backend mock: reglas del caso (máximo 10 por género y copias coherentes).
import { LIMITE_POR_GENERO, librosPorGenero, listarGeneros, usuariosConPrestamos } from "../mocks/db.js";

describe("backend mock (db)", () => {
  test("lista los géneros sin repetir", () => {
    const generos = listarGeneros();
    expect(generos).toEqual(["Novela", "Ciencia ficción", "Misterio", "Historia", "Fantasía"]);
  });

  test("devuelve como máximo 10 libros por género e informa el total", () => {
    const novela = librosPorGenero("Novela");
    expect(LIMITE_POR_GENERO).toBe(10);
    expect(novela.libros).toHaveLength(10);
    expect(novela.total).toBe(12);
    expect(librosPorGenero("Historia").libros).toHaveLength(8);
  });

  test("las copias prestadas más las disponibles suman las copias totales", () => {
    for (const genero of listarGeneros()) {
      for (const libro of librosPorGenero(genero).libros) {
        expect(libro.copiasPrestadas + libro.copiasDisponibles).toBe(libro.copiasTotales);
        expect(libro.copiasDisponibles).toBeGreaterThanOrEqual(0);
        expect(libro.prestamosActivos).toHaveLength(libro.copiasPrestadas);
      }
    }
  });

  test("un género inexistente devuelve null", () => {
    expect(librosPorGenero("Poesía")).toBeNull();
  });

  test("cada usuario trae sus préstamos con título, autor, ISBN y fechas", () => {
    const usuarios = usuariosConPrestamos();
    expect(usuarios).toHaveLength(13);
    expect(usuarios[0].prestamos[0]).toEqual(
      expect.objectContaining({ titulo: expect.any(String), autor: expect.any(String), isbn: expect.any(String), fechaPrestamo: expect.any(String), fechaDevolucion: expect.any(String) })
    );
    expect(usuarios.at(-1).prestamos).toEqual([]);
  });
});
