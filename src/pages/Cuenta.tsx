import React, { useState } from "react";
import { useUser } from "../context/UserContext";
import { clientes, ventas, detalleVentas, productos } from "../components/DatosSimulados";

export default function Cuenta() {
  const { user } = useUser();
  if (!user) return <p>Debes iniciar sesión</p>;

  const cliente = clientes.find(c => c.correo_cliente === user.correo);
  const misVentas = cliente ? ventas.filter(v => v.id_cliente === cliente.id_cliente) : [];

  // Modal y formulario
  const [mostrarModal, setMostrarModal] = useState(false);
  const [nombre, setNombre] = useState(cliente?.nombre_cliente || "");
  const [apellido, setApellido] = useState(cliente?.apellido_cliente || "");
  const [correo, setCorreo] = useState(cliente?.correo_cliente || "");
  const [telefono, setTelefono] = useState(cliente?.telefono || "");
  const [direccion, setDireccion] = useState(cliente?.direccion || "");
  const [fechaNac, setFechaNac] = useState(cliente?.fecha_nac_cliente || "");
  const [imagen, setImagen] = useState(cliente?.imagen_cliente || "/images/default-user.png");

  const [errores, setErrores] = useState<Record<string, string>>({});

  const handleImagenChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (reader.result) setImagen(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const validarCampos = () => {
    const nuevoErrores: Record<string, string> = {};
    let valido = true;

    if (!nombre.trim()) { nuevoErrores.nombre = "Nombre obligatorio"; valido = false; }
    if (!apellido.trim()) { nuevoErrores.apellido = "Apellido obligatorio"; valido = false; }
    if (!correo.trim()) { nuevoErrores.correo = "Correo obligatorio"; valido = false; }
    else if (!/\S+@\S+\.\S+/.test(correo)) { nuevoErrores.correo = "Formato de correo inválido"; valido = false; }
    if (!direccion.trim()) { nuevoErrores.direccion = "Dirección obligatoria"; valido = false; }
    if (!fechaNac.trim()) { nuevoErrores.fechaNac = "Fecha de nacimiento obligatoria"; valido = false; }

    setErrores(nuevoErrores);
    return valido;
  };

  const handleGuardar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cliente) return;
    if (!validarCampos()) return;

    cliente.nombre_cliente = nombre;
    cliente.apellido_cliente = apellido;
    cliente.correo_cliente = correo;
    cliente.telefono = telefono;
    cliente.direccion = direccion;
    cliente.fecha_nac_cliente = fechaNac;
    cliente.imagen_cliente = imagen;

    setMostrarModal(false);
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Mi Cuenta</h1>

      {/* Card de usuario */}
      <div className="cardSimple shadow p-4 mb-4 d-flex flex-column flex-md-row align-items-start w-100">
        {/* Izquierda: foto y nombre */}
        <div className="d-flex flex-column align-items-center me-md-4 mb-3 mb-md-0" style={{ minWidth: 200 }}>
          <img
            src={cliente?.imagen_cliente || "/images/default-user.png"}
            alt="Foto de perfil"
            style={{ width: 150, height: 150, borderRadius: "50%", marginBottom: "1rem", objectFit: "cover" }}
          />
          <h5>{cliente?.nombre_cliente} {cliente?.apellido_cliente}</h5>
          <button className="btn btn-primary mt-2" onClick={() => setMostrarModal(true)}>
            Editar Perfil
          </button>
        </div>

        {/* Derecha: info en columnas */}
        <div className="d-flex flex-wrap flex-grow-1">
          <div className="me-4 mb-3" style={{ minWidth: 200 }}>
            <p><strong>Correo:</strong> {cliente?.correo_cliente}</p>
            <p><strong>Teléfono:</strong> {cliente?.telefono || "-"}</p>
          </div>
          <div className="me-4 mb-3" style={{ minWidth: 200 }}>
            <p><strong>Dirección:</strong> {cliente?.direccion}</p>
            <p><strong>Fecha de Nacimiento:</strong> {cliente?.fecha_nac_cliente}</p>
          </div>
        </div>
      </div>

      {/* Historial de compras */}
      <h3>Historial de compras</h3>
      {misVentas.length === 0 ? (
        <div className="cardSimple p-3">
          <p>No tienes compras registradas aún.</p>
        </div>
      ) : (
        misVentas.map(v => (
          <div key={v.id_venta} className="cardSimple p-3 mb-3">
            <p><strong>Fecha:</strong> {v.fecha_venta}</p>
            <p><strong>Total:</strong> ${v.total_venta}</p>
            <ul>
              {detalleVentas
                .filter(d => d.id_venta === v.id_venta)
                .map(d => {
                  const prod = productos.find(p => p.id_producto === d.id_producto);
                  return <li key={d.id_detalle}>{prod?.nombre_producto} x{d.cantidad} - ${d.total}</li>;
                })}
            </ul>
          </div>
        ))
      )}

      {/* Modal edicion */}
      {mostrarModal && (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.7)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content cardSimple p-3">
              <h5 className="mb-3 text-center">Editar Perfil</h5>

              <form onSubmit={handleGuardar}>
                <div className="text-center mb-3">
                  <img
                    src={imagen || "/images/default-user.png"}
                    alt="Foto de perfil"
                    style={{ width: 120, height: 120, borderRadius: "50%", objectFit: "cover", marginBottom: "0.5rem" }}
                  />
                  <input type="file" accept="image/*" className="form-control mt-2" onChange={handleImagenChange} />
                </div>

                <div className="mb-2">
                  <label>Nombre</label>
                  <input
                    type="text"
                    className={`form-control ${errores.nombre ? "is-invalid" : ""}`}
                    value={nombre}
                    onChange={e => setNombre(e.target.value)}
                  />
                  {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
                </div>

                <div className="mb-2">
                  <label>Apellido</label>
                  <input
                    type="text"
                    className={`form-control ${errores.apellido ? "is-invalid" : ""}`}
                    value={apellido}
                    onChange={e => setApellido(e.target.value)}
                  />
                  {errores.apellido && <div className="invalid-feedback">{errores.apellido}</div>}
                </div>

                <div className="mb-2">
                  <label>Correo</label>
                  <input
                    type="email"
                    className={`form-control ${errores.correo ? "is-invalid" : ""}`}
                    value={correo}
                    onChange={e => setCorreo(e.target.value)}
                  />
                  {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
                </div>

                <div className="mb-2">
                  <label>Teléfono</label>
                  <input
                    className="form-control"
                    value={telefono}
                    onChange={e => setTelefono(e.target.value)}
                  />
                </div>

                <div className="mb-2">
                  <label>Dirección</label>
                  <input
                    className={`form-control ${errores.direccion ? "is-invalid" : ""}`}
                    value={direccion}
                    onChange={e => setDireccion(e.target.value)}
                  />
                  {errores.direccion && <div className="invalid-feedback">{errores.direccion}</div>}
                </div>

                <div className="mb-2">
                  <label>Fecha de Nacimiento</label>
                  <input
                    type="date"
                    className={`form-control ${errores.fechaNac ? "is-invalid" : ""}`}
                    value={fechaNac}
                    onChange={e => setFechaNac(e.target.value)}
                  />
                  {errores.fechaNac && <div className="invalid-feedback">{errores.fechaNac}</div>}
                </div>

                <div className="d-flex justify-content-end mt-3">
                  <button type="button" className="btn btn-secondary me-2" onClick={() => setMostrarModal(false)}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary">Guardar cambios</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
