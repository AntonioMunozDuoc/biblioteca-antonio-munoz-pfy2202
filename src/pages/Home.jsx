import { Link } from "react-router-dom";

function Home() {
  return (
    <section>
      <div className="rounded-2xl bg-gradient-to-br from-teal-800 to-teal-600 px-6 py-12 text-center text-white shadow-lg sm:px-12">
        <h1 className="font-titulo text-3xl font-bold sm:text-4xl">Biblioteca “Lecturas para Todos”</h1>
        <p className="mx-auto mt-3 max-w-2xl text-teal-50">
          Consulta qué libros tiene prestados cada usuario y revisa la disponibilidad de copias de la colección por género literario.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link to="/usuarios" className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition hover:border-teal-600 hover:shadow">
          <h2 className="font-titulo text-xl font-bold text-teal-800">Usuarios y préstamos</h2>
          <p className="mt-1 text-stone-600">Usuarios con los libros que han pedido: título, autor, ISBN y fechas de préstamo y devolución.</p>
        </Link>
        <Link to="/libros" className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition hover:border-teal-600 hover:shadow">
          <h2 className="font-titulo text-xl font-bold text-teal-800">Libros por género</h2>
          <p className="mt-1 text-stone-600">Filtra por género literario y revisa las copias prestadas y disponibles de cada libro.</p>
        </Link>
      </div>
    </section>
  );
}

export default Home;
