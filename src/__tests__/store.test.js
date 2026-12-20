// Pruebas de Redux: filtros, carga REST con createAsyncThunk y selector memoizado.
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server.js";
import { crearStore } from "../store/index.js";
import { buscarUsuario, seleccionarGenero } from "../store/filtrosSlice.js";
import { cargarUsuarios, seleccionarUsuariosFiltrados } from "../store/usuariosSlice.js";

describe("store (Redux)", () => {
  test("parte sin filtros ni usuarios", () => {
    const { usuarios, filtros } = crearStore().getState();
    expect(usuarios).toEqual({ items: [], estado: "inactivo", error: "" });
    expect(filtros).toEqual({ genero: "", busquedaUsuario: "" });
  });

  test("los filtros guardan el género y la búsqueda", () => {
    const store = crearStore();
    store.dispatch(seleccionarGenero("Fantasía"));
    store.dispatch(buscarUsuario("camila"));
    expect(store.getState().filtros).toEqual({ genero: "Fantasía", busquedaUsuario: "camila" });
  });

  test("cargarUsuarios guarda los usuarios que entrega el REST", async () => {
    const store = crearStore();
    const promesa = store.dispatch(cargarUsuarios());
    expect(store.getState().usuarios.estado).toBe("cargando");
    await promesa;
    const { estado, items } = store.getState().usuarios;
    expect(estado).toBe("listo");
    expect(items).toHaveLength(13);
  });

  test("no vuelve a pedir los usuarios si ya están cargados", async () => {
    let llamadas = 0;
    server.use(
      http.get("/api/usuarios", () => {
        llamadas += 1;
        return HttpResponse.json([]);
      })
    );
    const store = crearStore();
    await store.dispatch(cargarUsuarios());
    await store.dispatch(cargarUsuarios());
    expect(llamadas).toBe(1);
  });

  test("guarda el mensaje de error si el servidor responde 500", async () => {
    server.use(http.get("/api/usuarios", () => new HttpResponse(null, { status: 500 })));
    const store = crearStore();
    await store.dispatch(cargarUsuarios());
    expect(store.getState().usuarios).toEqual(expect.objectContaining({ estado: "error", error: "Error del servidor (500)." }));
  });

  test("guarda el mensaje de error si falla la red y permite reintentar", async () => {
    server.use(http.get("/api/usuarios", () => HttpResponse.error()));
    const store = crearStore();
    await store.dispatch(cargarUsuarios());
    expect(store.getState().usuarios.error).toBe("No pudimos conectar con el servidor.");

    server.resetHandlers();
    await store.dispatch(cargarUsuarios());
    expect(store.getState().usuarios.estado).toBe("listo");
  });

  test("el selector filtra por nombre sin distinguir mayúsculas y devuelve todo si no hay búsqueda", async () => {
    const store = crearStore();
    await store.dispatch(cargarUsuarios());
    expect(seleccionarUsuariosFiltrados(store.getState())).toHaveLength(13);

    store.dispatch(buscarUsuario("  RoJas "));
    const filtrados = seleccionarUsuariosFiltrados(store.getState());
    expect(filtrados.map((u) => u.nombre)).toEqual(["Camila Rojas"]);
  });
});
