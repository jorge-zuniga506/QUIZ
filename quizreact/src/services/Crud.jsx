const CARRITO_URL = "http://localhost:5000/carrito";

// LEER: Obtener todos los productos del carrito
export const obtenerCarrito = async () => {
    try {
        const response = await fetch(CARRITO_URL);
        return await response.json();
    } catch (error) {
        console.error("Error al obtener carrito:", error);
    }
};

// CREAR O ACTUALIZAR: Agrega producto o suma +1 si ya existe
export const agregarOActualizarProducto = async (producto) => {
    try {
        const res = await fetch(CARRITO_URL);
        const carrito = await res.json();
        
        // Buscamos si el producto ya está en el carrito
        const existe = carrito.find(item => item.idOriginal === producto.id);

        if (existe) {
            // Si existe, actualizamos la cantidad con PATCH
            const nuevaCantidad = (existe.cantidad || 1) + 1;
            await fetch(`${CARRITO_URL}/${existe.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cantidad: nuevaCantidad })
            });
        } else {
            // Si es nuevo, lo creamos con POST
            await fetch(CARRITO_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    ...producto, 
                    idOriginal: producto.id, 
                    id: undefined, // json-server genera un ID único
                    cantidad: 1 
                })
            });
        }
    } catch (error) {
        console.error("Error al agregar producto:", error);
    }
};

// ELIMINAR: Borra un producto específico
export const eliminarDelCarrito = async (id) => {
    await fetch(`${CARRITO_URL}/${id}`, { method: 'DELETE' });
};

// VACIAR: Borra todo el carrito (usado después de pagar)
export const vaciarCarrito = async (items) => {
    for (const item of items) {
        await fetch(`${CARRITO_URL}/${item.id}`, { method: 'DELETE' });
    }
};