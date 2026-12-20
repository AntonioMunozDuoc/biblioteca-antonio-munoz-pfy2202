import { formatoFecha, porcentajePrestado, textoCopias } from "../utils.js";

// Tarjeta de un libro: datos, copias prestadas/disponibles y usuarios que tienen copias prestadas.
function LibroCard({ libro }) {
  const sinCopias = libro.copiasDisponibles === 0;
  const porcentaje = porcentajePrestado(libro.copiasPrestadas, libro.copiasTotales);

  return (
    <article className="flex flex-col rounded-xl border border-stone-200 bg-white p-5 shadow-sm" data-testid="tarjeta-libro">
      <h3 className="font-titulo text-lg font-bold text-tinta">{libro.titulo}</h3>
      <p className="text-stone-600">{libro.autor}</p>
      <p className="mb-3 text-xs text-stone-500">ISBN {libro.isbn}</p>

      <div className="mb-3 flex flex-wrap gap-2 text-sm font-semibold">
        <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">Prestadas: {libro.copiasPrestadas}</span>
        <span className={`rounded-full px-3 py-1 ${sinCopias ? "bg-red-100 text-red-800" : "bg-teal-100 text-teal-800"}`}>
          Disponibles: {libro.copiasDisponibles}
        </span>
      </div>
      <div className="mb-1 h-2 overflow-hidden rounded-full bg-stone-200" aria-hidden="true">
        <div className="h-full bg-amber-500" style={{ width: `${porcentaje}%` }}></div>
      </div>
      <p className="mb-3 text-xs text-stone-500">{textoCopias(libro.copiasTotales)} en total</p>

      <div className="mt-auto border-t border-stone-100 pt-3">
        <h4 className="mb-1 text-sm font-semibold text-stone-700">Copias prestadas a:</h4>
        {libro.prestamosActivos.length === 0 ? (
          <p className="text-sm text-stone-500">Ninguna copia prestada.</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {libro.prestamosActivos.map((prestamo) => (
              <li key={prestamo.id}>
                <span className="font-medium text-tinta">{prestamo.usuario}</span>
                <span className="text-stone-500"> · desde el {formatoFecha(prestamo.fechaPrestamo)}, devuelve el {formatoFecha(prestamo.fechaDevolucion)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default LibroCard;
