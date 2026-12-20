import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-10 text-center shadow-sm">
      <h1 className="font-titulo text-5xl font-bold text-teal-800">404</h1>
      <p className="mt-2 text-stone-600">La página que buscas no existe.</p>
      <Link to="/" className="mt-5 inline-block rounded-lg bg-teal-700 px-4 py-2 font-medium text-white hover:bg-teal-800">
        Volver al inicio
      </Link>
    </div>
  );
}

export default NotFound;
