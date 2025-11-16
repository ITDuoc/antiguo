import React, { useEffect, useState } from "react";
import "../styles/theme.css";

//  Import datos simulados
import {
  productos,
  categorias,
  eventoGamer,
  type Producto,
  type Categoria,
} from "../components/DatosSimulados";

export default function Inicio() {
  const [productosDestacados, setProductosDestacados] = useState<Producto[]>([]);
  const [categoriasData, setCategoriasData] = useState<Categoria[]>([]);

  useEffect(() => {
    // Cargar los datos simulados
    setProductosDestacados(productos);
    setCategoriasData(categorias);

    // Efecto de fade-in en el hero
    const heroContent = document.querySelector(".hero-content");
    if (heroContent) heroContent.classList.add("fade-in");
  }, []);

  // Scroll suave hacia secciones
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* *** Hero *** */}
      <section className="hero d-flex flex-column justify-content-center align-items-center text-center">
        <div className="hero-overlay"></div>
        <div className="hero-content position-relative text-white">
          <h1 className="display-5 fw-bold mb-3">¡Bienvenido a LevelUp Gamer!</h1>
          <p className="lead mb-4">
            Sube de nivel tu experiencia gamer con nuestros productos y eventos exclusivos.
          </p>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => handleScroll("productos")}
          >
            Explorar Tienda
          </button>
        </div>
      </section>

      {/* ***  Carrusel Productos destacados *** */}
      <div className="container" id="productos" style={{ marginTop: "3rem" }}>
        <h2 className="mb-4 text-center">Productos Destacados</h2>
        <div id="carruselProductos" className="carousel slide mb-5" data-bs-ride="carousel">
          <div className="carousel-inner">
            {productosDestacados.map((producto, index) => (
              <div
                key={producto.id_producto}
                className={`carousel-item ${index === 0 ? "active" : ""}`}
              >
                <img
                  src={producto.imagen_producto}
                  className="d-block w-100"
                  alt={producto.nombre_producto}
                />
                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
                  <h5>{producto.nombre_producto}</h5>
                </div>
              </div>
            ))}
          </div>
          {/* ***  Controles del Carrusel  *** */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carruselProductos"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Anterior</span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carruselProductos"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Siguiente</span>
          </button>
        </div>

        {/* *** Categorias *** */}
        <h3 className="mb-3 text-center">Categorías</h3>
        <div className="row mb-5">
          {categoriasData.map((cat) => (
            <div key={cat.id_categoria} className="col-6 col-md-4 mb-3">
              <div className="card h-100 text-center">
                <img
                  src={cat.imagen_categoria}
                  className="card-img-top"
                  alt={cat.nombre_categoria}
                />
                <div className="card-body">
                  <h5 className="card-title">{cat.nombre_categoria}</h5>
                  <p className="card-text">{cat.descripcion_categoria}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* *** Mapa de eventos *** */}
        <h3 className="mb-3 text-center">Próximo Evento Gamer</h3>
        <div className="row mb-5">
          <div className="col-md-7 mb-3">
            <iframe
              className="event-map"
              src={eventoGamer.mapaEmbed}
              width="100%"
              height="400"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={eventoGamer.nombre}
            ></iframe>
          </div>
          <div className="col-md-5">
            <div className="cardSimple h-100">
              <div className="card-body">
                <h5 className="card-title text-violeta">{eventoGamer.nombre}</h5>
                <p className="card-text">
                  <strong>Fecha:</strong> {eventoGamer.fecha}
                </p>
                <p className="card-text">
                  <strong>Lugar:</strong> {eventoGamer.lugar}
                </p>
                <p className="card-text">{eventoGamer.descripcion}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
