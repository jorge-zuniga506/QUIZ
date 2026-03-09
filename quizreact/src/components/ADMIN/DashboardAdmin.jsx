import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { obtenerProductos, eliminarProducto, actualizarProducto, agregarProducto } from '../../services/AdminCrud';
import './DashboardAdmin.css';

const DashboardAdmin = () => {
    const [productos, setProductos] = useState([]);
    const [editando, setEditando] = useState(null);
    const [formData, setFormData] = useState({ nombre: '', precio: '', cat: '', img: '' });

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        const data = await obtenerProductos();
        setProductos(data || []);
    };

    const handleEliminar = async (id) => {
        const confirmacion = await Swal.fire({
            title: '¿Estás seguro?',
            text: "Esta acción no se puede deshacer",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#27ae60',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, eliminar'
        });

        if (confirmacion.isConfirmed) {
            await eliminarProducto(id);
            Swal.fire('Eliminado', 'El producto ha sido borrado', 'success');
            cargarDatos();
        }
    };

    const handleEditar = (prod) => {
        setEditando(prod.id);
        setFormData({ nombre: prod.nombre, precio: prod.precio, cat: prod.cat, img: prod.img });
    };

    const handleGuardar = async (e) => {
        e.preventDefault();
        if (editando) {
            await actualizarProducto(editando, formData);
            Swal.fire('Actualizado', 'Producto modificado con éxito', 'success');
        } else {
            await agregarProducto(formData);
            Swal.fire('Creado', 'Nuevo producto añadido', 'success');
        }
        setEditando(null);
        setFormData({ nombre: '', precio: '', cat: '', img: '' });
        cargarDatos();
    };

    return (
        <div className="admin-dashboard">
            <h2 className="title-admin">Panel de <span className="text-green">Administración</span></h2>

            {/* Formulario para Agregar/Editar */}
            <form className="admin-form" onSubmit={handleGuardar}>
                <h3>{editando ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h3>
                <div className="form-grid">
                    <input type="text" placeholder="Nombre" value={formData.nombre} onChange={(e) => setFormData({...formData, nombre: e.target.value})} required />
                    <input type="number" step="0.01" placeholder="Precio" value={formData.precio} onChange={(e) => setFormData({...formData, precio: e.target.value})} required />
                    <input type="text" placeholder="Categoría" value={formData.cat} onChange={(e) => setFormData({...formData, cat: e.target.value})} required />
                    <input type="text" placeholder="URL Imagen" value={formData.img} onChange={(e) => setFormData({...formData, img: e.target.value})} required />
                </div>
                <div className="form-buttons">
                    <button type="submit" className="btn-save">{editando ? 'Actualizar' : 'Guardar'}</button>
                    {editando && <button type="button" onClick={() => setEditando(null)} className="btn-cancel">Cancelar</button>}
                </div>
            </form>

            {/* Tabla de Productos */}
            <div className="table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Imagen</th>
                            <th>Nombre</th>
                            <th>Categoría</th>
                            <th>Precio</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map(prod => (
                            <tr key={prod.id}>
                                <td><img src={prod.img} alt={prod.nombre} className="img-mini" /></td>
                                <td>{prod.nombre}</td>
                                <td><span className={`tag ${prod.cat.toLowerCase()}`}>{prod.cat}</span></td>
                                <td>${prod.precio}</td>
                                <td>
                                    <button className="btn-edit" onClick={() => handleEditar(prod)}>Editar</button>
                                    <button className="btn-delete" onClick={() => handleEliminar(prod.id)}>Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DashboardAdmin;