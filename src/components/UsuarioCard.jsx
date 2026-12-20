import { contarActivos, formatoFecha } from "../utils.js";

// Tarjeta de un usuario con la tabla de los libros que ha pedido (título, autor, ISBN y fechas).
function UsuarioCard({ usuario }) {
  const activos = contarActivos(usuario.prestamos);

  return (
    <article className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm" data-testid="tarjeta-usuario">
      <header className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-titulo text-xl font-bold text-tinta">{usuario.nombre}</h2>
          <p className="text-sm text-stone-500">{usuario.email} · N° de socio {usuario.id}</p>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
          {activos} {activos === 1 ? "préstamo activo" : "préstamos activos"}
        </span>
      </header>

      {usuario.prestamos.length === 0 ? (
        <p className="text-sm text-stone-500">Este usuario aún no ha pedido libros en préstamo.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-stone-500">
                <th className="py-2 pr-3 font-medium">Título</th>
                <th className="py-2 pr-3 font-medium">Autor</th>
                <th className="py-2 pr-3 font-medium">ISBN</th>
                <th className="py-2 pr-3 font-medium">Préstamo</th>
                <th className="py-2 pr-3 font-medium">Devolución</th>
                <th className="py-2 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody>
              {usuario.prestamos.map((prestamo) => (
                <tr key={prestamo.id} className="border-b border-stone-100 last:border-0">
                  <td className="py-2 pr-3 font-medium text-tinta">{prestamo.titulo}</td>
                  <td className="py-2 pr-3">{prestamo.autor}</td>
                  <td className="py-2 pr-3 whitespace-nowrap">{prestamo.isbn}</td>
                  <td className="py-2 pr-3 whitespace-nowrap">{formatoFecha(prestamo.fechaPrestamo)}</td>
                  <td className="py-2 pr-3 whitespace-nowrap">{formatoFecha(prestamo.fechaDevolucion)}</td>
                  <td className="py-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${prestamo.estado === "activo" ? "bg-teal-100 text-teal-800" : "bg-stone-200 text-stone-700"}`}
                    >
                      {prestamo.estado === "activo" ? "Prestado" : "Devuelto"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}

export default UsuarioCard;
