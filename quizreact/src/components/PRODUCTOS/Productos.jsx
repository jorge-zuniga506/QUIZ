import React from 'react';
import './Productos.css';

const Productos = () => {
  const products = [
    { id: 1, name: 'Aguacate Hass', price: '3.99', category: 'Frutas', img: 'https://media.nidux.net/pull/600/800/13407/3046-product-60dcc62932308-080157-1.png', color: '#4ade80' },
    { id: 2, name: 'Salmon Fresco', price: '12.50', category: 'Carnicería', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400', color: '#fb7185' },
    { id: 3, name: 'Leche Entera', price: '1.10', category: 'Lácteos', img: 'https://walmartcr.vtexassets.com/arquivos/ids/415796/Leche-Marca-Coronado-Entera-En-Polvo-Instant-nea-100-De-Vaca-1-5kg-4-46649.jpg?v=638231530128600000', color: '#60a5fa' },
    { id: 4, name: 'Pan Artesanal', price: '2.45', category: 'Panadería', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', color: '#fbbf24' },
    { id: 5, name: 'Vino Tinto Reserva', price: '15.00', category: 'Bodega', img: 'https://walmartcr.vtexassets.com/arquivos/ids/906088/9476_01.jpg?v=638797899219970000', color: '#a855f7' },
    { id: 6, name: 'Pasta Italiana', price: '1.80', category: 'Abarrotes', img: 'https://walmartcr.vtexassets.com/arquivos/ids/536637/Pasta-Spaguetti-De-Cecco-500gr-1-86829.jpg?v=638422925445370000', color: '#f472b6' },
  ];

  return (
    <section className="variety-section">
      <div className="variety-container">
        <header className="variety-header">
          <div>
            <h2 className="variety-title">Todo lo que necesitas</h2>
            <p className="variety-subtitle">Explora nuestra variedad de categorías seleccionadas.</p>
          </div>
         <a href="/productos"> <button className="view-all-btn">Ver pasillos →</button></a>
        </header>

        <div className="variety-grid">
          {products.map((item) => (
            <div key={item.id} className="variety-card">
              <div className="image-wrapper">
                <div className="category-badge" style={{ backgroundColor: item.color }}>
                  {item.category}
                </div>
                <img src={item.img} alt={item.name} />
                <div className="overlay-actions">
                  <button className="icon-btn">❤️</button>
                  <button className="icon-btn">🛒</button>
                </div>
              </div>
              
              <div className="variety-details">
                <span className="stock-status">● Disponible</span>
                <h3 className="item-name">{item.name}</h3>
                <div className="price-row">
                  <span className="item-price">${item.price}</span>
                  <button className="add-btn">Añadir</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Productos;