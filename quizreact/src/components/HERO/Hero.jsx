import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Frescura en <span>cada compra</span>
        </h1>

        <p>
          Los mejores productos frescos, al mejor precio.
          Tu supermercado de confianza.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Crear Cuenta →</button>
          <button className="btn-secondary">Iniciar Sesión</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;