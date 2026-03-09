import React from "react";
import "./Navbar.css";
import { FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <FaShoppingCart className="icon" />
        <h2 className="logo">FreshMart</h2>
      </div>

      <div className="navbar-right">
        <a href="/login" className="login">Iniciar Sesión</a>
        <a href="/register" className="register">Registrarse</a>
      </div>
    </nav>
  );
};

export default Navbar;