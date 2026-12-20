import { gql } from "@apollo/client";

// Géneros literarios para armar el filtro.
export const GENEROS = gql`
  query Generos {
    generos
  }
`;

// Libros de un género (máximo 10) con sus copias y los usuarios que tienen copias prestadas.
export const LIBROS_POR_GENERO = gql`
  query LibrosPorGenero($genero: String!) {
    librosPorGenero(genero: $genero) {
      genero
      total
      libros {
        id
        titulo
        autor
        isbn
        copiasTotales
        copiasPrestadas
        copiasDisponibles
        prestamosActivos {
          id
          usuario
          fechaPrestamo
          fechaDevolucion
        }
      }
    }
  }
`;
