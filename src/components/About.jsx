import React, { useState } from 'react';
import './About.css';

const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'Mikel Azkoiti Adrados',
    description: 'Desarrollador frontend en React.',
    image: '/driver.png',
  },
  {
    id: 2,
    name: 'Hector Martinez Pantoja',
    description: 'Desarrollador frontend en React.',
    image: '/driver.png',
  },
  {
    id: 3,
    name: 'Jose Antonio Diaz Garcia',
    description: 'Desarrollador frontend en React.',
    image: '/driver.png',
  },
];

const About = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? TEAM_MEMBERS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === TEAM_MEMBERS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="about-container">
      <h1>Acerca de nosotros</h1>
      <div id="info">
        Somos el equipo número 1 de la asignatura de Ingeniería del Software Avanzada. Nuestro objetivo es desarrollar una aplicación web que permita a los usuarios localizar estaciones de servicio y obtener información sobre ellas, como precios de combustible, servicios disponibles y ubicación. La aplicación está diseñada para ser fácil de usar y accesible desde cualquier dispositivo con conexión a Internet.
      </div>

      <section className="carousel-section" data-testid="about-carousel">
        <div className="carousel-wrapper">
          <button
            type="button"
            className="carousel-btn"
            onClick={handlePrev}
            aria-label="Compañero anterior"
            data-testid="carousel-prev"
          >
            &#10094;
          </button>

          <div className="carousel-viewport">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.id}
                  className="carousel-item"
                  data-testid="carousel-item"
                >
                  <img
                    src={member.image}
                    alt={`Foto de ${member.name}`}
                    className="member-image"
                    data-testid="member-image"
                  />
                  <h2 className="member-name" data-testid="member-name">
                    {member.name}
                  </h2>
                  <p
                    className="member-description"
                    data-testid="member-description"
                  >
                    {member.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="carousel-btn"
            onClick={handleNext}
            aria-label="Siguiente compañero"
            data-testid="carousel-next"
          >
            &#10095;
          </button>
        </div>

        <div className="carousel-dots">
          {TEAM_MEMBERS.map((member, index) => (
            <button
              key={member.id}
              type="button"
              className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Ir a ${member.name}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;