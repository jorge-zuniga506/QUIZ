import React, { useEffect, useState } from 'react';
import { obtenerCarrito, eliminarDelCarrito, vaciarCarrito } from '../../services/crud';
import Swal from 'sweetalert2';
import emailjs from '@emailjs/browser';
import './ProductosAgregados.css';

const ProductosAgregados = () => {
    const [items, setItems] = useState([]);

    // Carga inicial de datos desde db.json
    const cargarProductos = async () => {
        const datos = await obtenerCarrito();
        setItems(datos || []);
    };

    useEffect(() => {
        cargarProductos();
    }, []);

    // Cálculo del total de la venta
    const calcularTotal = () => {
        return items.reduce((acc, item) => acc + (parseFloat(item.precio) * item.cantidad), 0).toFixed(2);
    };

    // Control de cantidades (+ / -)
    const cambiarCantidad = async (id, nuevaCantidad) => {
        if (nuevaCantidad < 1) return;
        try {
            await fetch(`http://localhost:5000/carrito/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cantidad: nuevaCantidad })
            });
            cargarProductos();
        } catch (error) {
            console.error("Error al actualizar cantidad:", error);
        }
    };

    // --- LÓGICA DE ENVÍO CON EMAILJS ---
    const enviarCorreoTicket = (emailUsuario) => {
        const listaTexto = items
            .map(i => `${i.nombre} (x${i.cantidad}) - $${(i.precio * i.cantidad).toFixed(2)}`)
            .join('\n');

        const templateParams = {
            user_email: emailUsuario, 
            productos: listaTexto,    
            total: calcularTotal(),    
        };

        emailjs.send(
            'service_b9bw44m',   
            'template_qivahnb',  
            templateParams,
            '7ednSIUrqJ2hAUFN-'   
        )
        .then(() => console.log("¡Correo enviado con éxito!"))
        .catch((error) => console.error("Error al enviar el correo:", error));
    };

    // --- PROCESO DE PAGO ---
    const procesarPago = async () => {
        if (items.length === 0) return;

        const listaHtml = items.map(i => 
            `<li style="display:flex; justify-content:space-between; margin-bottom:8px; border-bottom: 1px solid #f0f0f0; padding-bottom: 5px;">
                <span>${i.nombre} <b>x${i.cantidad}</b></span>
                <span>$${(i.precio * i.cantidad).toFixed(2)}</span>
            </li>`
        ).join('');

        const { value: email } = await Swal.fire({
            title: 'Tiquete de Venta',
            html: `
                <div style="text-align:left; border: 2px solid #27ae60; padding: 20px; border-radius: 10px; background: #fff;">
                    <h4 style="margin-top:0; text-align:center; color:#27ae60;">RESUMEN DE COMPRA</h4>
                    <ul style="list-style:none; padding:0; margin:15px 0;">${listaHtml}</ul>
                    <div style="display:flex; justify-content:space-between; font-size: 1.3rem; font-weight: bold; border-top: 2px solid #27ae60; padding-top: 10px;">
                        <span>TOTAL:</span>
                        <span style="color:#27ae60;">$${calcularTotal()}</span>
                    </div>
                </div>
                <p style="margin-top:20px; font-weight: 500;">Ingresa tu correo para recibir el tiquete:</p>
            `,
            input: 'email',
            inputPlaceholder: 'ejemplo@correo.com',
            showCancelButton: true,
            confirmButtonText: 'Confirmar y Pagar',
            confirmButtonColor: '#27ae60',
            cancelButtonText: 'Seguir comprando',
            inputValidator: (value) => {
                if (!value) return '¡El correo es obligatorio!';
            }
        });

        if (email) {
            enviarCorreoTicket(email);
            
            await Swal.fire({
                title: '¡Pago Confirmado!',
                text: `Hemos enviado el detalle de tu compra a ${email}`,
                icon: 'success',
                confirmButtonColor: '#27ae60'
            });

            // Vaciamos el carrito en la DB y refrescamos
            await vaciarCarrito(items);
            cargarProductos();
        }
    };

    return (
        <div className="seccion-carrito">
            <h2 className="carrito-titulo">Tu <span className="text-green">Carrito</span></h2>
            
            {items.length === 0 ? (
                <div className="carrito-vacio" style={{textAlign: 'center', padding: '100px 20px'}}>
                    <h3 style={{color: '#999'}}>No tienes productos seleccionados</h3>
                    <button onClick={() => window.location.href='/productos'} className="btn-pagar-final" style={{marginTop: '20px'}}>
                        Ir a comprar
                    </button>
                </div>
            ) : (
                <>
                    <div className="productos-grid-extenso">
                        {items.map((item) => (
                            <div key={item.id} className="card-variedad">
                                <div className="card-img-container">
                                    <span className={`tag-cat ${item.cat?.toLowerCase()}`}>{item.cat}</span>
                                    <img src={item.img} alt={item.nombre} />
                                </div>
                                <div className="card-body">
                                    <h3 className="card-title">{item.nombre}</h3>
                                    <div className="card-footer-row">
                                        <span className="price">${item.precio}</span>
                                        <div className="controles-carrito">
                                            <button onClick={() => cambiarCantidad(item.id, item.cantidad - 1)}>-</button>
                                            <span>{item.cantidad}</span>
                                            <button onClick={() => cambiarCantidad(item.id, item.cantidad + 1)}>+</button>
                                        </div>
                                    </div>
                                    <button className="delete-btn-full" onClick={() => eliminarDelCarrito(item.id).then(cargarProductos)}>
                                        Quitar producto
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="contenedor-pago">
                        <div className="total-display">
                            <span>Total de la orden:</span>
                            <span className="total-monto">${calcularTotal()}</span>
                        </div>
                        <button className="btn-pagar-final" onClick={procesarPago}>
                            PAGAR AHORA Y ENVIAR TIQUETE
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default ProductosAgregados;