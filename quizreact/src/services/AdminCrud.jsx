const PRODUCTOS_URL = "http://localhost:5000/productos"; // Asegúrate de tener "productos" en tu db.json

export const obtenerProductos = async () => {
    const res = await fetch(PRODUCTOS_URL);
    return await res.json();
};

export const eliminarProducto = async (id) => {
    await fetch(`${PRODUCTOS_URL}/${id}`, { method: 'DELETE' });
};

export const actualizarProducto = async (id, data) => {
    await fetch(`${PRODUCTOS_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
};

export const agregarProducto = async (data) => {
    await fetch(PRODUCTOS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
};