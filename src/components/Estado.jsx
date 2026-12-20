// Muestra spinner o error mientras los datos no estén listos; si lo están, renderiza el contenido.
function Estado({ loading, error, children }) {
  if (loading) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-teal-800" role="status">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-teal-200 border-t-teal-700" aria-hidden="true"></div>
        <p>Cargando...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-800" role="alert">
        {error}
      </div>
    );
  }
  return children;
}

export default Estado;
