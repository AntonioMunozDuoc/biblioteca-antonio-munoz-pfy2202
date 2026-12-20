import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Usuarios from "./pages/Usuarios.jsx";
import Libros from "./pages/Libros.jsx";
import NotFound from "./pages/NotFound.jsx";

// Todas las rutas se declaran aquí; Layout aporta el menú y renderiza la página hija en <Outlet />.
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/usuarios" element={<Usuarios />} />
        <Route path="/libros" element={<Libros />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
