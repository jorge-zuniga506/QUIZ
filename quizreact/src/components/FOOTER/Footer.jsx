import React from 'react';
import './Footer.css';
import { FaShoppingCart } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="freshmart-footer">
      <div className="freshmart-footer-container">
        
        {/* Lado Izquierdo: Logo */}
        <div className="freshmart-logo-section">
          <FaShoppingCart className="freshmart-footer-icon" />
          <span className="freshmart-brand-name">FreshMart</span>
        </div>

        {/* Lado Derecho: Info y Dueño */}
        <div className="freshmart-info-section">
          <p className="owner-text">Propietario: <strong>Jorge Zuñiga</strong></p>
          <p className="copyright-text">
            © 2026 FreshMart. Todos los derechos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;