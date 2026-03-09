import React from 'react';
import './Features.css';

const Features = () => {
  const info = [
    {
      title: "Productos Frescos",
      desc: "Seleccionamos lo mejor del campo para tu mesa cada día.",
      icon: "🍃", // Puedes usar Lucide-react o FontAwesome aquí
      bgColor: "#e8f5e9"
    },
    {
      title: "Entrega Rápida",
      desc: "Recibe tus compras en la puerta de tu hogar en menos de 2 horas.",
      icon: "🚚",
      bgColor: "#fff3e0"
    },
    {
      title: "Precios Justos",
      desc: "Los mejores precios del mercado con ofertas exclusivas cada semana.",
      icon: "💳",
      bgColor: "#fff3e0"
    },
    {
      title: "Abierto Siempre",
      desc: "Disponibles 24/7 para que compres cuando lo necesites.",
      icon: "🕒",
      bgColor: "#e8f5e9"
    }
  ];

  return (
    <section className="features-section">
      <div className="features-grid">
        {info.map((item, index) => (
          <div key={index} className="feature-card">
            <div className="icon-box" style={{ backgroundColor: item.bgColor }}>
              <span className="feature-icon">{item.icon}</span>
            </div>
            <h3 className="feature-title">{item.title}</h3>
            <p className="feature-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;