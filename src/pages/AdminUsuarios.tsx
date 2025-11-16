import React, { useState } from "react";
import { clientes, vendedores, administradores } from "../components/DatosSimulados";

type Rol = "cliente" | "vendedor" | "administrador";

interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  contrasenia: string;
  telefono?: string;
  direccion: string;
  fecha_nac: string;
  rol: Rol | "";
}

export default function AdminUsuarios() {
  // Estado que contiene todos los usuarios combinados de clientes, vendedores y administradores
  const [usuarios, setUsuarios] = useState<Usuario[]>([
    ...clientes.map(c => ({
      id: c.id_cliente,
      nombre: c.nombre_cliente,
      apellido: c.apellido_cliente,
      correo: c.correo_cliente,
      contrasenia: c.contrasenia_cliente,
      telefono: c.telefono,
      direccion: c.direccion,
      fecha_nac: c.fecha_nac_cliente,
      rol: "cliente" as Rol,
    })),
    ...vendedores.map(v => ({
      id: v.id_vendedor,
      nombre: v.nombre_vendedor,
      apellido: v.apellido_vendedor,
      correo: v.correo_vendedor,
      contrasenia: v.contrasenia_vendedor,
      direccion: "",
      fecha_nac: v.fecha_nac_vendedor,
      rol: "vendedor" as Rol,
    })),
    ...administradores.map(a => ({
      id: a.id_administrador,
      nombre: a.nombre_administrador,
      apellido: a.apellido_administrador,
      correo: a.correo_administrador,
      contrasenia: a.contrasenia_administrador,
      direccion: "",
      fecha_nac: a.fecha_nac_administrador,
      rol: "administrador" as Rol,
    })),
  ]);

  // Estado para controlar la visibilidad del modal
  const [showModal, setShowModal] = useState(false);
  // Estado para manejar el usuario que se esta editando
  const [editUsuario, setEditUsuario] = useState<Usuario | null>(null);
  // Estado para manejar un nuevo usuario que se agregara
  const [nuevoUsuario, setNuevoUsuario] = useState<Usuario>({
    id: Date.now(),
    nombre: "",
    apellido: "",
    correo: "",
    contrasenia: "",
    telefono: "",
    direccion: "",
    fecha_nac: "",
    rol: "",
  });
  // Estado para almacenar errores de validacion por campo
  const [errores, setErrores] = useState<Record<string, string>>({});

  // Funcion para validar campos obligatorios y formato de correo
  const validarUsuario = (usuario: Usuario) => {
    const nuevoErrores: Record<string, string> = {};
    let valido = true;

    if (!usuario.nombre) { nuevoErrores.nombre = "Nombre obligatorio"; valido = false; }
    if (!usuario.apellido) { nuevoErrores.apellido = "Apellido obligatorio"; valido = false; }
    if (!usuario.correo) {
      nuevoErrores.correo = "Correo obligatorio"; valido = false;
    } else if (!/\S+@\S+\.\S+/.test(usuario.correo)) {
      nuevoErrores.correo = "Formato de correo inválido"; valido = false;
    }
    if (!usuario.contrasenia) { nuevoErrores.contrasenia = "Contraseña obligatoria"; valido = false; }
    if (!usuario.direccion) { nuevoErrores.direccion = "Dirección obligatoria"; valido = false; }
    if (!usuario.fecha_nac) { nuevoErrores.fecha_nac = "Fecha de nacimiento obligatoria"; valido = false; }
    if (!usuario.rol) { nuevoErrores.rol = "Debe seleccionar un rol"; valido = false; }

    setErrores(nuevoErrores);
    return valido;
  };

  // Funcion que abre el modal para editar un usuario
  const handleEditar = (usuario: Usuario) => {
    setEditUsuario(usuario);
    setErrores({});
    setShowModal(true);
  };

  // Funcion que guarda cambios al editar un usuario
  const handleGuardar = () => {
    if (editUsuario && validarUsuario(editUsuario)) {
      setUsuarios(prev =>
        prev.map(u => (u.id === editUsuario.id ? editUsuario : u))
      );
      setEditUsuario(null);
      setShowModal(false);
    }
  };

  // Funcion que agrega un nuevo usuario
  const handleAgregar = () => {
    if (validarUsuario(nuevoUsuario)) {
      setUsuarios(prev => [...prev, { ...nuevoUsuario, id: Date.now() }]);
      setNuevoUsuario({
        id: Date.now(),
        nombre: "",
        apellido: "",
        correo: "",
        contrasenia: "",
        telefono: "",
        direccion: "",
        fecha_nac: "",
        rol: "",
      });
      setShowModal(false);
    }
  };

  // Funcion que elimina un usuario
  const handleEliminar = (id: number) => {
    setUsuarios(prev => prev.filter(u => u.id !== id));
  };

  return (
    <div className="container mt-4">
      {/* Titulo de la seccion */}
      <h2 className="mb-3">Gestión de Usuarios</h2>

      {/* Boton para agregar nuevo usuario */}
      <button
        className="btn btn-primary mb-3"
        onClick={() => {
          setNuevoUsuario({
            id: Date.now(),
            nombre: "",
            apellido: "",
            correo: "",
            contrasenia: "",
            telefono: "",
            direccion: "",
            fecha_nac: "",
            rol: "",
          });
          setShowModal(true);
          setEditUsuario(null);
          setErrores({});
        }}
      >
        Agregar Usuario
      </button>

      {/* Tabla de usuarios dentro de cardSimple con borde morado y bordes redondeados */}
      <div className="cardSimple p-3 mb-3">
        <div className="table-responsive">
          <table
            className="table table-dark table-striped mb-0"
            style={{
              borderRadius: "10px",
              overflow: "hidden",
              border: "2px solid var(--color-morado)",
            }}
          >
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map(u => (
                <tr key={u.id}>
                  <td>{u.nombre}</td>
                  <td>{u.apellido}</td>
                  <td>{u.correo}</td>
                  <td>{u.rol}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-secondary me-2"
                      onClick={() => handleEditar(u)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleEliminar(u.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal para agregar o editar usuario */}
      {showModal && (
        <div
          className="modal d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content cardSimple p-3">
              <h5>{editUsuario ? "Editar Usuario" : "Agregar Usuario"}</h5>

              {/* Campos de formulario */}
              <div className="mb-2">
                <label>Nombre</label>
                <input
                  type="text"
                  className={`form-control ${errores.nombre ? "is-invalid" : ""}`}
                  value={editUsuario?.nombre ?? nuevoUsuario.nombre}
                  onChange={e => {
                    if (editUsuario) setEditUsuario({ ...editUsuario, nombre: e.target.value });
                    else setNuevoUsuario({ ...nuevoUsuario, nombre: e.target.value });
                  }}
                />
                {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
              </div>

              <div className="mb-2">
                <label>Apellido</label>
                <input
                  type="text"
                  className={`form-control ${errores.apellido ? "is-invalid" : ""}`}
                  value={editUsuario?.apellido ?? nuevoUsuario.apellido}
                  onChange={e => {
                    if (editUsuario) setEditUsuario({ ...editUsuario, apellido: e.target.value });
                    else setNuevoUsuario({ ...nuevoUsuario, apellido: e.target.value });
                  }}
                />
                {errores.apellido && <div className="invalid-feedback">{errores.apellido}</div>}
              </div>

              <div className="mb-2">
                <label>Correo</label>
                <input
                  type="email"
                  className={`form-control ${errores.correo ? "is-invalid" : ""}`}
                  value={editUsuario?.correo ?? nuevoUsuario.correo}
                  onChange={e => {
                    if (editUsuario) setEditUsuario({ ...editUsuario, correo: e.target.value });
                    else setNuevoUsuario({ ...nuevoUsuario, correo: e.target.value });
                  }}
                />
                {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
              </div>

              <div className="mb-2">
                <label>Contraseña</label>
                <input
                  type="password"
                  className={`form-control ${errores.contrasenia ? "is-invalid" : ""}`}
                  value={editUsuario?.contrasenia ?? nuevoUsuario.contrasenia}
                  onChange={e => {
                    if (editUsuario) setEditUsuario({ ...editUsuario, contrasenia: e.target.value });
                    else setNuevoUsuario({ ...nuevoUsuario, contrasenia: e.target.value });
                  }}
                />
                {errores.contrasenia && <div className="invalid-feedback">{errores.contrasenia}</div>}
              </div>

              <div className="mb-2">
                <label>Dirección</label>
                <input
                  type="text"
                  className={`form-control ${errores.direccion ? "is-invalid" : ""}`}
                  value={editUsuario?.direccion ?? nuevoUsuario.direccion}
                  onChange={e => {
                    if (editUsuario) setEditUsuario({ ...editUsuario, direccion: e.target.value });
                    else setNuevoUsuario({ ...nuevoUsuario, direccion: e.target.value });
                  }}
                />
                {errores.direccion && <div className="invalid-feedback">{errores.direccion}</div>}
              </div>

              <div className="mb-2">
                <label>Fecha de Nacimiento</label>
                <input
                  type="date"
                  className={`form-control ${errores.fecha_nac ? "is-invalid" : ""}`}
                  value={editUsuario?.fecha_nac ?? nuevoUsuario.fecha_nac}
                  onChange={e => {
                    if (editUsuario) setEditUsuario({ ...editUsuario, fecha_nac: e.target.value });
                    else setNuevoUsuario({ ...nuevoUsuario, fecha_nac: e.target.value });
                  }}
                />
                {errores.fecha_nac && <div className="invalid-feedback">{errores.fecha_nac}</div>}
              </div>

              <div className="mb-2">
                <label>Rol</label>
                <select
                  className={`form-control ${errores.rol ? "is-invalid" : ""}`}
                  value={editUsuario?.rol ?? nuevoUsuario.rol}
                  onChange={e => {
                    const valor = e.target.value as Rol | "";
                    if (editUsuario) setEditUsuario({ ...editUsuario, rol: valor });
                    else setNuevoUsuario({ ...nuevoUsuario, rol: valor });
                  }}
                >
                  <option value="">Seleccionar rol</option>
                  <option value="cliente">Cliente</option>
                  <option value="vendedor">Vendedor</option>
                  <option value="administrador">Administrador</option>
                </select>
                {errores.rol && <div className="invalid-feedback">{errores.rol}</div>}
              </div>

              {/* Botones de accion del modal */}
              <div className="d-flex justify-content-end mt-3">
                <button
                  className="btn btn-secondary me-2"
                  onClick={() => setShowModal(false)}
                >
                  Cancelar
                </button>
                <button
                  className="btn btn-primary"
                  onClick={editUsuario ? handleGuardar : handleAgregar}
                >
                  {editUsuario ? "Guardar cambios" : "Agregar usuario"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
