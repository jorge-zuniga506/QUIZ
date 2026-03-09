import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { agregarOActualizarProducto } from '../../services/crud';
import './ProductosPag.css';

const ProductosPag = () => {
    const [mostrarAviso, setMostrarAviso] = useState(false);

    const productosVariados = [
        { id: 1, nombre: 'Manzana Gala', precio: '2.30', cat: 'Frutas', img: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400' },
        { id: 2, nombre: 'Tomate Saladette', precio: '1.50', cat: 'Verduras', img: 'https://walmartcr.vtexassets.com/arquivos/ids/530600/Tomate-Seleccion-Especial-Kilo-4-A-6-Unidades-Aproximadamente-1-26256.jpg?v=638419994295830000' },
        { id: 3, nombre: 'Queso Manchego', precio: '4.80', cat: 'Lácteos', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSid9ViUPs-02ORavbdtHYdPMgdS7g63GcSnw&s' },
        { id: 4, nombre: 'Rib Eye Corte Fino', precio: '18.90', cat: 'Carnes', img: 'https://walmartcr.vtexassets.com/arquivos/ids/635847/53633_01.jpg?v=638562225380000000' },
        { id: 5, nombre: 'Arroz Integral 1kg', precio: '2.10', cat: 'Abarrotes', img: 'https://walmartcr.vtexassets.com/arquivos/ids/1055542/arroz-bio-integral-tio-pelon-95-grano-entero-1000-g-7441006003610.jpg?v=639046887944200000' },
        { id: 6, nombre: 'Detergente Líquido', precio: '8.50', cat: 'Limpieza', img: 'https://walmartcr.vtexassets.com/arquivos/ids/753080/63342_01.jpg?v=638654996583030000' },
        { id: 7, nombre: 'Aguacate Hass', precio: '3.99', cat: 'Frutas', img: 'https://media.nidux.net/pull/600/800/13407/3046-product-60dcc62932308-080157-1.png' },
        { id: 8, nombre: 'Salmon Atlántico', precio: '12.50', cat: 'Carnes', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400' },
        { id: 9, nombre: 'Yogurt Natural', precio: '1.20', cat: 'Lácteos', img: 'https://walmartcr.vtexassets.com/arquivos/ids/574271/Yogurt-Entero-Dos-Pinos-Natural-Sin-Az-car-A-adido-Y-Con-Probi-ticos-1kg-1-87121.jpg?v=638469455279070000' },
        { id: 10, nombre: 'Aceite de Oliva', precio: '9.30', cat: 'Abarrotes', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400' },
        { id: 11, nombre: 'Brócoli Fresco', precio: '1.80', cat: 'Verduras', img: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400' },
        { id: 12, nombre: 'Vino Tinto Reserva', precio: '15.00', cat: 'Bodega', img: 'https://walmartcr.vtexassets.com/arquivos/ids/906088/9476_01.jpg?v=638797899219970000' },
    ];

    const handleAgregar = async (item) => {
        await agregarOActualizarProducto(item);
        setMostrarAviso(true);
        setTimeout(() => setMostrarAviso(false), 4000);
    };

    return (
        <div className="catalogo-variedad">
            {mostrarAviso && (
                <div className="toast-carrito">
                    <p>✅ ¡Producto añadido!</p>
                    <Link to="/carrito" className="btn-ir">Ir al Carrito →</Link>
                </div>
            )}

            <div className="catalogo-header">
                <h1>Nuestra <span className="text-green">Variedad</span></h1>
            </div>

            <div className="productos-grid-extenso">
                {productosVariados.map((item) => (
                    <div key={item.id} className="card-variedad">
                        <div className="card-img-container">
                            <span className={`tag-cat ${item.cat.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}>
                                {item.cat}
                            </span>
                            <img src={item.img} alt={item.nombre} />
                        </div>
                        <div className="card-body">
                            <h3 className="card-title">{item.nombre}</h3>
                            <div className="card-footer-row">
                                <span className="price">${item.precio}</span>
                                <button className="add-btn-mini" onClick={() => handleAgregar(item)}>+</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductosPag;