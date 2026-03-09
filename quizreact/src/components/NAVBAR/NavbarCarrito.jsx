import React from "react";
import "./NavbarCarrito.css";
import { FaShoppingCart, FaArrowLeft } from "react-icons/fa";

const NavbarCarrito = () => {
  return (
    <nav className="navbar-carrito">
      <div className="navbar-left">
        <FaShoppingCart className="icon-green" />
        <h2 className="logo">FreshMart</h2>
      </div>

      <div className="navbar-right">
        <ul className="navbar-menu">
          <li>
            <a href="/productos" className="nav-item back-link">
              <FaArrowLeft className="mini-icon" /> Volver a la tienda
            </a>
          </li>
          <li><span className="nav-item active">Mi Carrito</span></li>
        </ul>
        
        <div className="owner-badge">
          <span>Tienda de Jorge Zuñiga</span>
        </div>
      </div>
    </nav>
  );
};

export default NavbarCarrito;