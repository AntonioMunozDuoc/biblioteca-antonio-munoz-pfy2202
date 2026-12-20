import { configureStore } from "@reduxjs/toolkit";
import filtrosReducer from "./filtrosSlice.js";
import usuariosReducer from "./usuariosSlice.js";

// Crea un store nuevo (las pruebas usan uno por cada render para que no compartan estado).
export const crearStore = () => configureStore({ reducer: { usuarios: usuariosReducer, filtros: filtrosReducer } });

export const store = crearStore();
