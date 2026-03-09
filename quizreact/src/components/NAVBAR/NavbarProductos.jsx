import React from "react";
import "./NavbarProductos.css";
import { FaShoppingCart } from "react-icons/fa";

const NavbarProductos = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        {/* Este es el icono verde que mencionaste */}
        <div className="icon-container">
          <FaShoppingCart className="nav-icon-green" />
        </div>
        <h2 className="logo">FreshMart</h2>
      </div>
      <div className="navbar-right">
        <ul className="navbar-menu">
          <li><a href="/" className="nav-item">Inicio</a></li>
          <li><a href="/productos" className="nav-item">Productos</a></li>
        </ul>
        <div className="cart-container">
          <FaShoppingCart className="icon" />
          <a href="/carrito"><span className="cart-text">Carrito</span></a>
        </div>
      </div>
    </nav>
  );
};

export default NavbarProductos;