# Biblioteca "Lecturas para Todos": gestión de préstamos

Antonio Muñoz

**Asignatura:** Desarrollo Frontend II (PFY2202)
**Evaluación:** Evaluación Final Transversal, Semana 9 (forma B)

Aplicación para que la administración de la biblioteca "Lecturas para Todos" vea qué libros tiene prestados cada usuario y revise la disponibilidad de copias de la colección por género literario. Está hecha con **React 18, Vite, React Router v6, Redux Toolkit, Apollo Client y Tailwind CSS**. Solo lista información (sin login y sin crear, modificar ni eliminar).

## Enlaces

- **Repositorio:** https://github.com/AntonioMunozDuoc/biblioteca-antonio-munoz-pfy2202
- **Sitio publicado (GitHub Pages):** https://antoniomunozduoc.github.io/biblioteca-antonio-munoz-pfy2202/
- **Video (Kaltura):** _pegar aquí el enlace del video_

## Requerimientos del caso

| Requerimiento | Dónde se cumple |
| --- | --- |
| Visualizar usuarios con los libros que han pedido (nombre, título, autor, ISBN, fechas de préstamo y devolución) | Página `/usuarios` (`pages/Usuarios.jsx`, `components/UsuarioCard.jsx`), datos por **REST**. |
| Filtrar libros por género, máximo 10 por género | Página `/libros` (`pages/Libros.jsx`); el límite lo aplica el backend mock (`LIMITE_POR_GENERO` en `mocks/db.js`) y la página indica "Mostrando X de Y". |
| Por libro: copias prestadas y disponibles, detalles y usuarios con copias prestadas | `components/LibroCard.jsx`, datos por **GraphQL**. |
| Sin login, solo lectura | La app abre directo en Inicio y no tiene formularios de creación, edición ni borrado. |
| Backend solo mock, consumido por REST y GraphQL | MSW en `src/mocks/` (ver siguiente sección). |

## Backend mock (MSW)

El backend es un **Mock Service Worker**. En el navegador responde con `setupWorker` y en Jest con `setupServer`, usando los mismos handlers (`src/mocks/handlers.js`). Los datos están en `src/mocks/data.js` (50 libros en 5 géneros, 13 usuarios y 33 préstamos) y las consultas en `src/mocks/db.js`: las copias prestadas se calculan desde los préstamos activos y las disponibles son `copiasTotales - copiasPrestadas`, así los números siempre cuadran.

| Tecnología | Endpoint | Uso |
| --- | --- | --- |
| REST | `GET /api/usuarios` | Usuarios con sus préstamos (título, autor, ISBN, fechas y estado). Se pide con `createAsyncThunk` de Redux. |
| GraphQL | `query Generos` | Géneros para armar el filtro (`useQuery`). |
| GraphQL | `query LibrosPorGenero($genero: String!)` | Hasta 10 libros del género con copias prestadas/disponibles y los usuarios que tienen copias prestadas (`useQuery`). |

Los géneros con más de 10 libros (Novela con 12 y Fantasía con 11) permiten comprobar el límite.

## Estado con Redux Toolkit

| Slice | Qué guarda |
| --- | --- |
| `usuariosSlice` | Usuarios traídos por REST con su estado (`inactivo`, `cargando`, `listo`, `error`). El thunk `cargarUsuarios` no vuelve a pedir los datos si ya están cargados. El selector `seleccionarUsuariosFiltrados` está memoizado con `createSelector`. |
| `filtrosSlice` | Género elegido y búsqueda de usuario. Al vivir en Redux, se conservan al cambiar de página. |

## Rutas (React Router v6)

| Ruta | Página |
| --- | --- |
| `/` | Inicio |
| `/usuarios` | Usuarios con sus libros prestados y búsqueda por nombre |
| `/libros` | Libros por género con copias prestadas y disponibles |
| `*` | 404 |

Se usa `HashRouter` para que las rutas funcionen en GitHub Pages.

## Cumplimiento de la pauta

| Criterio | Dónde se cumple |
| --- | --- |
| 1. Navegación y estado (React Router y Redux) | `App.jsx` con rutas anidadas y `Layout` con `Outlet`; store con `configureStore` y dos slices en `src/store/`. |
| 2. Framework CSS | Tailwind CSS 3 en todo el sitio (`tailwind.config.js`, `index.css`), con grillas y breakpoints (`sm:`, `lg:`) para que sea responsivo. |
| 3. Backend mock con REST y GraphQL | MSW: REST para usuarios y GraphQL para géneros y libros (tabla anterior). |
| 4. Pruebas unitarias > 70% | Jest con `jest.config.cjs` y `jest.setup.js`; 41 pruebas en `src/__tests__/` con cobertura 100% (umbral configurado en 70%). |
| 5. Pruebas E2E > 50% | Cypress con 6 pruebas en `cypress/e2e/biblioteca.cy.js`; la cobertura del código se mide con `@cypress/code-coverage` y `vite-plugin-istanbul`. |
| 6. Componente frontend según el caso | Páginas y componentes descritos en "Requerimientos del caso". |
| 7. Video | Ver enlace de Kaltura; guion en `docs/GUION_VIDEO.md`. |
| 8. GitHub | Repositorio público con este README, estructura clara y las instrucciones de ejecución. |
| Linting | ESLint 9 con reglas propias en `eslint.config.js`; `npm run lint` sin errores ni advertencias. |

## Cómo ejecutar

```bash
npm install
npm run dev            # app en http://localhost:5173
npm run lint           # ESLint
npm test               # pruebas unitarias (Jest + RTL + MSW)
npm run test:coverage  # pruebas unitarias con reporte de cobertura (carpeta coverage/)
npm run build          # compilación (carpeta dist/)
npm run preview        # prueba la compilación con la base de GitHub Pages
```

### Pruebas E2E con Cypress

Se necesitan **dos terminales**: la app corriendo y Cypress.

```bash
# Terminal 1
npm run dev

# Terminal 2
npm run cy:open        # modo interactivo: E2E Testing > Chrome > biblioteca.cy.js
npm run cy:run         # modo consola
npm run cy:coverage    # muestra el resumen de cobertura E2E (reporte HTML en coverage-e2e/lcov-report)
```

| N° | Prueba E2E | Qué valida |
| --- | --- | --- |
| 1 | Inicio | Presentación y navegación a cada sección. |
| 2 | Usuarios (REST) | 13 usuarios y los datos, ISBN y fechas de sus libros prestados. |
| 3 | Búsqueda de usuarios | Filtro por nombre, usuario sin préstamos y sin resultados. |
| 4 | Libros (GraphQL) | Filtro por género, máximo 10 libros, copias prestadas/disponibles y usuarios con copias. |
| 5 | Redux | El género elegido se conserva al cambiar de página. |
| 6 | 404 | Ruta inexistente y regreso al inicio. |

La cobertura E2E funciona porque, en desarrollo (`npm run dev`), `vite-plugin-istanbul` instrumenta `src/` y Cypress junta esos datos al terminar cada prueba. Al compilar para producción no se instrumenta nada.

## Pruebas unitarias y cobertura

Se usan **Jest** (con `jest-fixed-jsdom`) y **React Testing Library**; todas las llamadas REST y GraphQL se simulan con **MSW** (`src/mocks/server.js`). Se miden todos los archivos de `src/` excepto el punto de entrada (`main.jsx`), el worker del navegador (`mocks/browser.js`) y los utilitarios de prueba (`mocks/server.js`, `test-utils.jsx`).

| Archivo de prueba | Qué cubre |
| --- | --- |
| `utils.test.js` | Formato de fechas, plural de copias, porcentajes y conteo de préstamos activos. |
| `db.test.js` | Reglas del mock: máximo 10 por género, copias que suman el total, género inexistente. |
| `store.test.js` | Slices de Redux, carga REST (éxito, 500, falla de red, no repetir la petición) y selector. |
| `Estado.test.jsx` | Carga, error y contenido. |
| `UsuarioCard.test.jsx` | Tabla de préstamos, plural y usuario sin préstamos. |
| `LibroCard.test.jsx` | Copias, usuarios con copias prestadas y libro sin préstamos. |
| `Layout.test.jsx` | Menú, enlace activo y pie. |
| `Paginas.test.jsx` | Inicio y 404. |
| `Usuarios.test.jsx` | Carga REST, búsqueda, búsqueda guardada en Redux y error del servidor. |
| `Libros.test.jsx` | Carga GraphQL, límite de 10, copias, cambio de género, género guardado y errores. |
| `App.test.jsx` | Flujo completo entre páginas, filtro conservado y rutas inválidas. |

Resultado de `npm run test:coverage`: **11 suites, 41 pruebas, todas aprobadas**.

| % Stmts | % Branch | % Funcs | % Lines |
| --- | --- | --- | --- |
| 100 | 100 | 100 | 100 |

## Linting

`eslint.config.js` (ESLint 9, formato *flat config*) combina `@eslint/js`, `eslint-plugin-react` y `eslint-plugin-react-hooks`, y agrega reglas propias: `eqeqeq`, `no-var`, `prefer-const`, `no-console` (advertencia) y `no-unused-vars`. `npm run lint:fix` corrige automáticamente lo que se pueda.

## Despliegue en GitHub Pages

```bash
npm run deploy         # compila y publica la carpeta dist/ en la rama gh-pages
```

Después, en GitHub: Settings > Pages > Source: rama `gh-pages`, carpeta `/ (root)`.

## Evidencia

### Cobertura de pruebas unitarias (Jest)

![Cobertura Jest](docs/cobertura.png)

### Pruebas E2E (Cypress)

![Pruebas E2E Cypress](docs/cypress.png)

### Cobertura E2E

![Cobertura E2E](docs/cobertura-e2e.png)
