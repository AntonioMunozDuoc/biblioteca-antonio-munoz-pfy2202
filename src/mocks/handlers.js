import { delay, graphql, http, HttpResponse } from "msw";
import { librosPorGenero, listarGeneros, usuariosConPrestamos } from "./db.js";

export const handlers = [
  // REST: usuarios con los libros que tienen o tuvieron en préstamo.
  http.get("/api/usuarios", async () => {
    await delay(400);
    return HttpResponse.json(usuariosConPrestamos());
  }),

  // GraphQL: géneros literarios disponibles para el filtro.
  graphql.query("Generos", async () => {
    await delay(200);
    return HttpResponse.json({ data: { generos: listarGeneros() } });
  }),

  // GraphQL: libros de un género con sus copias y los usuarios que las tienen prestadas.
  graphql.query("LibrosPorGenero", async ({ variables }) => {
    await delay(500);
    const resultado = librosPorGenero(variables.genero);
    if (!resultado) return HttpResponse.json({ errors: [{ message: `El género "${variables.genero}" no existe` }] });
    // Apollo Client necesita __typename para normalizar la caché.
    const librosGenero = {
      __typename: "LibrosGenero",
      ...resultado,
      libros: resultado.libros.map((libro) => ({
        __typename: "Libro",
        ...libro,
        prestamosActivos: libro.prestamosActivos.map((prestamo) => ({ __typename: "Prestamo", ...prestamo })),
      })),
    };
    return HttpResponse.json({ data: { librosPorGenero: librosGenero } });
  }),
];
