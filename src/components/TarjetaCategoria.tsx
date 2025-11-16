import React from "react";

interface Props {
  nombre: string;
  imagen: string;
}

export const TarjetaCategoria: React.FC<Props> = ({ nombre, imagen }) => {
  return (
    <div className="col-6 col-md-4 col-lg-3 mb-4">
      <div className="card text-center shadow">
        <img src={imagen} className="card-img-top" alt={nombre} />
        <div className="card-body">
          <h5 className="card-title">{nombre}</h5>
          <button className="btn btn-primary btn-sm">Ver más</button>
        </div>
      </div>
    </div>
  );
};
