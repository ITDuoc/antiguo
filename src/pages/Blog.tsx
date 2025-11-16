import React, { useState } from "react";
import { noticias, type Noticia, type Comentario } from "../components/NoticiasBlog";
import { useUser } from "../context/UserContext";
import { clientes } from "../components/DatosSimulados";

export default function Blog() {
  const { user } = useUser();
  const [vistaNoticia, setVistaNoticia] = useState<Noticia | null>(null);
  const [comentarios, setComentarios] = useState<Comentario[]>([]);
  const [nuevoComentario, setNuevoComentario] = useState("");

  const handleAbrirNoticia = (noticia: Noticia) => {
    setVistaNoticia(noticia);
    setComentarios(noticia.comentarios);
  };

  const handleAgregarComentario = () => {
    if (!user || user.rol !== "cliente") return;

    const cliente = clientes.find(c => c.correo_cliente === user.correo);
    if (!cliente) return;

    const nuevo: Comentario = {
      id: Date.now(),
      id_cliente: cliente.id_cliente,
      texto: nuevoComentario,
      fecha: new Date().toLocaleDateString(),
    };

    setComentarios(prev => [...prev, nuevo]);
    setNuevoComentario("");
  };

  // Vista de todas las noticias
  if (!vistaNoticia) {
    return (
      <div className="container mt-4">
        <h1 className="mb-4">Blog Gamer</h1>
        {noticias.map(n => (
          <div key={n.id} className="cardSimple mb-3 p-3 d-flex flex-row">
            <img src={n.imagen} alt={n.titulo} style={{ width: "200px", height: "120px", objectFit: "cover", marginRight: "1rem" }} />
            <div>
              <h5>{n.titulo}</h5>
              <p className="text-muted">{n.fecha}</p>
              <p>{n.contenido.slice(0, 120)}...</p>
              <button className="btn btn-outline-primary btn-sm" onClick={() => handleAbrirNoticia(n)}>Leer más</button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Vista de noticia completa
  return (
    <div className="container mt-4">
      <button className="btn btn-secondary mb-3" onClick={() => setVistaNoticia(null)}>← Volver al blog</button>
      <div className="cardSimple p-3">
        <h2>{vistaNoticia.titulo}</h2>
        <p className="text-muted">{vistaNoticia.fecha}</p>
        <img src={vistaNoticia.imagen} alt={vistaNoticia.titulo} style={{ width: "100%", maxHeight: "400px", objectFit: "cover", marginBottom: "1rem" }} />
        <p>{vistaNoticia.contenido}</p>

        <h5>Comentarios</h5>
        {comentarios.map(c => {
          const cliente = clientes.find(cl => cl.id_cliente === c.id_cliente);
          return (
            <div key={c.id} className="cardSimple p-2 mb-2 d-flex align-items-start">
              {cliente && (
                <img
                  src={cliente.imagen_cliente || "https://via.placeholder.com/40"}
                  alt={cliente.nombre_cliente}
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginRight: "0.5rem"
                  }}
                />
              )}
              <div>
                <p style={{ margin: 0 }}>
                  <strong>{cliente?.nombre_cliente} {cliente?.apellido_cliente}</strong>{" "}
                  <span className="text-muted" style={{ fontSize: "0.8rem" }}>{c.fecha}</span>
                </p>
                <p style={{ margin: 0 }}>{c.texto}</p>
              </div>
            </div>
          );
        })}

        {user && user.rol === "cliente" && (
          <div className="mt-3">
            <textarea className="form-control mb-2" rows={3} value={nuevoComentario} onChange={e => setNuevoComentario(e.target.value)} placeholder="Escribe tu comentario..." />
            <button className="btn btn-primary" onClick={handleAgregarComentario}>Agregar comentario</button>
          </div>
        )}
      </div>
    </div>
  );
}
