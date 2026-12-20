import { createSlice } from "@reduxjs/toolkit";

// Filtros de la interfaz. Viven en Redux para que se conserven al cambiar de página.
const filtrosSlice = createSlice({
  name: "filtros",
  initialState: { genero: "", busquedaUsuario: "" },
  reducers: {
    seleccionarGenero: (estado, accion) => {
      estado.genero = accion.payload;
    },
    buscarUsuario: (estado, accion) => {
      estado.busquedaUsuario = accion.payload;
    },
  },
});

export const { seleccionarGenero, buscarUsuario } = filtrosSlice.actions;
export default filtrosSlice.reducer;
