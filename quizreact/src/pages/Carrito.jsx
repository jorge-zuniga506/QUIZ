import NavbarCarrito from "../components/NAVBAR/NavbarCarrito";
import Footer from "../components/FOOTER/Footer";
import ProductosAgregados from "../components/PRODUCTOSAGREGADOS/ProductosAgregados"; // Importación corregida

function Carrito() {
    return (
        <>
            <NavbarCarrito />
            <div style={{ padding: '20px' }}>
                <h2 style={{ textAlign: 'center' }}>Tu Selección</h2>
                <ProductosAgregados />
            </div>
            <Footer />
        </>
    );
}

export default Carrito;