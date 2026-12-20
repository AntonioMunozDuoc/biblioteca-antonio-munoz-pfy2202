import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Estado from "../components/Estado.jsx";
import UsuarioCard from "../components/UsuarioCard.jsx";
import { buscarUsuario } from "../store/filtrosSlice.js";
import { cargarUsuarios, seleccionarUsuariosFiltrados } from "../store/usuariosSlice.js";

function Usuarios() {
  const dispatch = useDispatch();
  const { estado, error } = useSelector((state) => state.usuarios);
  const busqueda = useSelector((state) => state.filtros.busquedaUsuario);
  const usuarios = useSelector(seleccionarUsuariosFiltrados);

  // REST: la primera vez carga los usuarios con sus préstamos; después quedan guardados en Redux.
  useEffect(() => {
    dispatch(cargarUsuarios());
  }, [dispatch]);

  return (
    <section>
      <h1 className="font-titulo text-3xl font-bold text-tinta">Usuarios y libros prestados</h1>
      <Estado loading={estado === "inactivo" || estado === "cargando"} error={error}>
        <label className="my-5 block max-w-md text-sm font-medium text-stone-700">
          Buscar usuario
          <input
            type="search"
            placeholder="Nombre del usuario"
            value={busqueda}
            onChange={(e) => dispatch(buscarUsuario(e.target.value))}
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
          />
        </label>

        {usuarios.length === 0 ? (
          <p className="rounded-xl border border-stone-200 bg-white p-5">Ningún usuario coincide con tu búsqueda.</p>
        ) : (
          <div className="grid gap-4">
            {usuarios.map((usuario) => (
              <UsuarioCard key={usuario.id} usuario={usuario} />
            ))}
          </div>
        )}
      </Estado>
    </section>
  );
}

export default Usuarios;
