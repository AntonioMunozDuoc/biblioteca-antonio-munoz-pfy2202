import { useQuery } from "@apollo/client";
import { useDispatch, useSelector } from "react-redux";
import Estado from "../components/Estado.jsx";
import LibroCard from "../components/LibroCard.jsx";
import { GENEROS, LIBROS_POR_GENERO } from "../graphql/queries.js";
import { seleccionarGenero } from "../store/filtrosSlice.js";

function Libros() {
  const dispatch = useDispatch();
  const generoElegido = useSelector((state) => state.filtros.genero);

  // GraphQL: géneros para el filtro y, con el género activo, sus libros (máximo 10).
  const { data: datosGeneros, loading: cargandoGeneros, error: errorGeneros } = useQuery(GENEROS);
  const generos = datosGeneros?.generos ?? [];
  const generoActivo = generoElegido || generos[0] || "";
  const { data, loading, error } = useQuery(LIBROS_POR_GENERO, { variables: { genero: generoActivo }, skip: !generoActivo });
  const resultado = data?.librosPorGenero;

  return (
    <section>
      <h1 className="font-titulo text-3xl font-bold text-tinta">Libros por género</h1>
      <Estado loading={cargandoGeneros} error={errorGeneros?.message}>
        <div className="my-5 flex flex-wrap gap-2" role="group" aria-label="Filtrar por género literario">
          {generos.map((genero) => (
            <button
              key={genero}
              type="button"
              aria-pressed={genero === generoActivo}
              onClick={() => dispatch(seleccionarGenero(genero))}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                genero === generoActivo ? "border-teal-700 bg-teal-700 text-white" : "border-stone-300 bg-white text-stone-700 hover:border-teal-600"
              }`}
            >
              {genero}
            </button>
          ))}
        </div>

        <Estado loading={loading} error={error?.message}>
          {resultado && (
            <>
              <p className="mb-4 text-stone-600" data-testid="resumen-genero">
                Mostrando {resultado.libros.length} de {resultado.total} libros del género {resultado.genero} (máximo 10 por género).
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {resultado.libros.map((libro) => (
                  <LibroCard key={libro.id} libro={libro} />
                ))}
              </div>
            </>
          )}
        </Estado>
      </Estado>
    </section>
  );
}

export default Libros;
