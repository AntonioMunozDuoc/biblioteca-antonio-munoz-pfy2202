import { NavLink, Outlet } from "react-router-dom";

const enlace = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${isActive ? "bg-white/20 text-white" : "text-teal-50 hover:bg-white/10"}`;

// Plantilla común: menú superior + contenido de la ruta (Outlet) + pie.
function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-teal-800 shadow">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3" aria-label="Menú principal">
          <NavLink to="/" className="flex items-center gap-2 font-titulo text-xl font-bold text-white">
            <svg viewBox="0 0 24 24" className="h-7 w-7 text-amber-300" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z" />
              <path d="M4 21h15" />
              <path d="M9 7h6" />
            </svg>
            Lecturas para Todos
          </NavLink>
          <div className="flex flex-wrap gap-1">
            <NavLink to="/" end className={enlace}>Inicio</NavLink>
            <NavLink to="/usuarios" className={enlace}>Usuarios y préstamos</NavLink>
            <NavLink to="/libros" className={enlace}>Libros por género</NavLink>
          </div>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="bg-teal-900 px-4 py-4 text-center text-sm text-teal-100">
        Biblioteca “Lecturas para Todos” · Desarrollo Frontend II (PFY2202)
      </footer>
    </div>
  );
}

export default Layout;
