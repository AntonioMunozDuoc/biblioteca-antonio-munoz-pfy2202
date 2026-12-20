// "Consultas" sobre los datos del mock: unen usuarios, libros y préstamos y calculan las copias.
import { libros, prestamos, usuarios } from "./data.js";

// Requisito del caso: máximo de libros que se listan por género.
export const LIMITE_POR_GENERO = 10;

export const listarGeneros = () => [...new Set(libros.map((libro) => libro.genero))];

const buscarLibro = (id) => libros.find((libro) => libro.id === id);
const buscarUsuario = (id) => usuarios.find((usuario) => usuario.id === id);

// REST: cada usuario con los libros que ha pedido prestados (título, autor, ISBN y fechas).
export function usuariosConPrestamos() {
  return usuarios.map((usuario) => ({
    ...usuario,
    prestamos: prestamos
      .filter((prestamo) => prestamo.usuarioId === usuario.id)
      .map(({ id, libroId, fechaPrestamo, fechaDevolucion, estado }) => {
        const { titulo, autor, isbn } = buscarLibro(libroId);
        return { id, titulo, autor, isbn, fechaPrestamo, fechaDevolucion, estado };
      }),
  }));
}

// GraphQL: libros de un género (máximo 10) con copias prestadas/disponibles y quién tiene cada copia prestada.
export function librosPorGenero(genero) {
  const delGenero = libros.filter((libro) => libro.genero === genero);
  if (delGenero.length === 0) return null;

  const lista = delGenero.slice(0, LIMITE_POR_GENERO).map((libro) => {
    const activos = prestamos.filter((prestamo) => prestamo.libroId === libro.id && prestamo.estado === "activo");
    return {
      ...libro,
      copiasPrestadas: activos.length,
      copiasDisponibles: libro.copiasTotales - activos.length,
      prestamosActivos: activos.map(({ id, usuarioId, fechaPrestamo, fechaDevolucion }) => ({
        id,
        usuario: buscarUsuario(usuarioId).nombre,
        fechaPrestamo,
        fechaDevolucion,
      })),
    };
  });

  return { genero, total: delGenero.length, libros: lista };
}
