import React from "react";
import "./Navbar.css"; // Puedes reutilizar el mismo CSS para mantener el estilo
import { FaUserShield, FaStore } from "react-icons/fa";

const NavbarAdmin = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        {/* Cambiamos el icono del carrito por uno de seguridad/admin */}
        <FaUserShield className="icon" />
        <h2 className="logo">FreshMart <span className="admin-tag">Admin</span></h2>
      </div>

      <div className="navbar-right">
        {/* Enlace para que el admin pueda ver cómo queda la tienda */}
        <a href="/" className="view-store">
            <FaStore style={{ marginRight: '5px' }} /> Ver Tienda
        </a>
        {/* Botón de cierre de sesión con un estilo diferenciado si deseas */}
        <a href="/login" className="logout-btn">Cerrar Sesión</a>
      </div>
    </nav>
  );
};

export default NavbarAdmin;