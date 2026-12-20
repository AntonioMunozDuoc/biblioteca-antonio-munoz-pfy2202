# Guion del video (Kaltura, 6 a 8 minutos)

Antes de grabar: `npm run dev` en una terminal, el editor abierto en el proyecto y el navegador en `http://localhost:5173`.

## 1. Presentación (30 s)
- Nombre, asignatura (PFY2202) y el caso: biblioteca "Lecturas para Todos".
- Qué hace la app: lista usuarios con sus libros prestados y libros por género con sus copias. Solo lectura y sin login.
- Tecnologías: React, Vite, React Router, Redux Toolkit, Apollo Client, Tailwind CSS, MSW, Jest, RTL y Cypress.

## 2. Funcionamiento en vivo (2 min)
- **Inicio:** las dos tarjetas de acceso y el menú.
- **Usuarios y préstamos:** mostrar un usuario con su tabla (título, autor, ISBN, fechas y estado). Buscar "valentina", luego "ignacio" (sin préstamos) y "zzz" (sin resultados).
- **Libros por género:** mostrar Novela con "Mostrando 10 de 12" (límite de 10). Señalar en un libro las copias prestadas y disponibles y los usuarios con copias prestadas ("Los detectives salvajes": 0 disponibles). Cambiar a Historia y a Fantasía.
- **Estado conservado:** dejar elegido "Fantasía", ir a Usuarios y volver: el filtro sigue ahí.
- **Responsividad:** achicar la ventana (F12, modo dispositivo) y mostrar cómo cambian las grillas y el menú.
- Ruta inexistente (`#/no-existe`) para mostrar el 404.

## 3. Integración frontend y backend (2 min)
- Abrir `src/mocks/handlers.js`: el REST `/api/usuarios` y las consultas GraphQL `Generos` y `LibrosPorGenero`.
- Abrir `src/mocks/db.js`: `LIMITE_POR_GENERO` (máximo 10) y cómo se calculan las copias disponibles.
- Abrir `src/store/usuariosSlice.js`: el thunk `cargarUsuarios` (REST) y la condición que evita pedir dos veces.
- Abrir `src/pages/Libros.jsx` y `src/graphql/queries.js`: `useQuery` con `skip` y variables.
- En el navegador (F12 > Network) mostrar la petición REST y las peticiones a `/graphql`.

## 4. Explicación del código (1,5 min)
- `App.jsx` y `Layout.jsx`: rutas anidadas con `Outlet`.
- `src/store/`: `filtrosSlice` (género y búsqueda) y `usuariosSlice`, con el selector memoizado.
- Componentes: `Estado`, `UsuarioCard` y `LibroCard`, y para qué sirve cada uno.
- Tailwind: clases responsivas (`sm:grid-cols-2 lg:grid-cols-3`) y `tailwind.config.js`.

## 5. Pruebas (2 min)
- `npm run lint` sin errores.
- `npm run test:coverage`: 41 pruebas aprobadas y la tabla de cobertura (mayor a 70%).
- Mostrar un ejemplo de prueba con RTL (`Libros.test.jsx`) y cómo MSW simula el backend en Jest.
- `npm run cy:open`: ejecutar `biblioteca.cy.js` (6 pruebas) y luego `npm run cy:run` con `npm run cy:coverage` para mostrar la cobertura E2E (mayor a 50%).

## 6. Cierre (15 s)
- Mostrar el repositorio en GitHub con su README y el sitio publicado en GitHub Pages.
