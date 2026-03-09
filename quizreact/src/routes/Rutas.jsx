import { BrowserRouter, Routes, Route } from "react-router-dom";
import Inicio from "../pages/Inicio";
import PaginaProductos from "../pages/PaginaProductos";
import Carrito from "../pages/Carrito"
import Login from "../pages/Login";
import RegisterPage from "../pages/Register";
import AdminPage from "../pages/Admin";
import Cliente from "../pages/Cliente";

function Rutas() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<PaginaProductos />} />
        <Route path="/carrito" element={<Carrito/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<RegisterPage/>} />
        <Route path="/admin" element={<AdminPage/>} />
        <Route path="/cliente" element={<Cliente />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Rutas;
