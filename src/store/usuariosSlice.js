import { createAsyncThunk, createSelector, createSlice } from "@reduxjs/toolkit";

// REST: pide los usuarios con sus préstamos. Si ya están cargados (o cargando) no vuelve a pedirlos.
export const cargarUsuarios = createAsyncThunk(
  "usuarios/cargar",
  async (_, { rejectWithValue }) => {
    try {
      const respuesta = await fetch("/api/usuarios");
      if (!respuesta.ok) return rejectWithValue(`Error del servidor (${respuesta.status}).`);
      return await respuesta.json();
    } catch {
      return rejectWithValue("No pudimos conectar con el servidor.");
    }
  },
  { condition: (_, { getState }) => !["cargando", "listo"].includes(getState().usuarios.estado) }
);

const usuariosSlice = createSlice({
  name: "usuarios",
  initialState: { items: [], estado: "inactivo", error: "" },
  extraReducers: (builder) => {
    builder
      .addCase(cargarUsuarios.pending, (estado) => {
        estado.estado = "cargando";
        estado.error = "";
      })
      .addCase(cargarUsuarios.fulfilled, (estado, accion) => {
        estado.estado = "listo";
        estado.items = accion.payload;
      })
      .addCase(cargarUsuarios.rejected, (estado, accion) => {
        estado.estado = "error";
        estado.error = accion.payload;
      });
  },
});

// Usuarios cuyo nombre contiene el texto buscado (memoizado: solo recalcula si cambian los datos o la búsqueda).
export const seleccionarUsuariosFiltrados = createSelector(
  [(estado) => estado.usuarios.items, (estado) => estado.filtros.busquedaUsuario],
  (items, busqueda) => {
    const termino = busqueda.trim().toLowerCase();
    return termino === "" ? items : items.filter((usuario) => usuario.nombre.toLowerCase().includes(termino));
  }
);

export default usuariosSlice.reducer;
