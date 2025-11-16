import React, { useState, type FormEvent } from "react";
import { useUser, type UserRole } from "../context/UserContext";
import { clientes } from "../components/DatosSimulados";

interface Props {
  onNavigate: (pagina: string) => void;
}

export default function Registro({ onNavigate }: Props) {
  const { login } = useUser();
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasenia, setContrasenia] = useState("");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");
  const [idComuna, setIdComuna] = useState("");
  const [fechaNac, setFechaNac] = useState("");
  const [rol, setRol] = useState<UserRole>("cliente");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const correoLower = correo.trim().toLowerCase();

    // Verificar si ya existe un usuario con el mismo correo
    const usuarioExistente = clientes.find(
      (c) => c.correo_cliente.toLowerCase() === correoLower
    );

    if (usuarioExistente) {
      alert("Ya existe un usuario con este correo.");
      return;
    }

    // Simular registro del nuevo usuario
    if (rol === "cliente") {
      clientes.push({
        id_cliente: clientes.length + 1,
        nombre_cliente: nombre,
        apellido_cliente: apellido,
        correo_cliente: correoLower,
        contrasenia_cliente: contrasenia,
        telefono,
        direccion,
        id_comuna: parseInt(idComuna) || 0,
        fecha_nac_cliente: fechaNac,
      });
    }

    // Crear objeto de sesion de usuario
    const usuario = {
      nombre: `${nombre} ${apellido}`,
      correo: correoLower,
      rol,
    };

    login(usuario);
    alert("Cuenta creada con éxito");
    onNavigate("cuenta");
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h2 className="text-center mb-4">Crear cuenta (simulado)</h2>
      <form onSubmit={handleSubmit} className="cardSimple p-4 shadow">
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              className="form-control"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Apellido</label>
            <input
              type="text"
              className="form-control"
              value={apellido}
              onChange={(e) => setApellido(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Correo</label>
          <input
            type="email"
            className="form-control"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            value={contrasenia}
            onChange={(e) => setContrasenia(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Teléfono</label>
          <input
            type="tel"
            className="form-control"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Dirección</label>
          <input
            type="text"
            className="form-control"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">ID Comuna</label>
          <input
            type="number"
            className="form-control"
            value={idComuna}
            onChange={(e) => setIdComuna(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Fecha de Nacimiento</label>
          <input
            type="date"
            className="form-control"
            value={fechaNac}
            onChange={(e) => setFechaNac(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Rol</label>
          <select
            className="form-select"
            value={rol as string}
            onChange={(e) => setRol(e.target.value as UserRole)}
          >
            <option value="cliente">Cliente</option>
            <option value="administrador">Administrador</option>
            <option value="vendedor">Vendedor</option>
          </select>
        </div>

        <div className="d-flex justify-content-between mt-4">
          <button type="submit" className="btn btn-primary">
            Crear cuenta
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate("inicio")}
          >
            Volver al inicio
          </button>
        </div>
      </form>
    </div>
  );
}
