import React, { useState, type FormEvent } from "react";
import { useUser } from "../context/UserContext";
import { clientes, vendedores, administradores } from "../components/DatosSimulados";
import type { UserRole } from "../context/UserContext";

export default function Login({ onNavigate }: { onNavigate: (pagina: string) => void }) {
  const { login } = useUser();
  const [correo, setCorreo] = useState("");
  const [contrasenia, setContrasenia] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const correoLower = correo.trim().toLowerCase();
    let usuarioNombre: string | undefined;
    let usuarioCorreo: string | undefined;
    let rol: UserRole = null;

    // Buscar cliente
    const cliente = clientes.find(
      (c) =>
        c.correo_cliente.toLowerCase() === correoLower &&
        c.contrasenia_cliente === contrasenia
    );
    if (cliente) {
      usuarioNombre = `${cliente.nombre_cliente} ${cliente.apellido_cliente}`;
      usuarioCorreo = cliente.correo_cliente;
      rol = "cliente";
    }

    // Buscar vendedor
    if (!rol) {
      const vendedor = vendedores.find(
        (v) =>
          v.correo_vendedor.toLowerCase() === correoLower &&
          v.contrasenia_vendedor === contrasenia
      );
      if (vendedor) {
        usuarioNombre = `${vendedor.nombre_vendedor} ${vendedor.apellido_vendedor}`;
        usuarioCorreo = vendedor.correo_vendedor;
        rol = "vendedor";
      }
    }

    // Buscar administrador
    if (!rol) {
      const admin = administradores.find(
        (a) =>
          a.correo_administrador.toLowerCase() === correoLower &&
          a.contrasenia_administrador === contrasenia
      );
      if (admin) {
        usuarioNombre = `${admin.nombre_administrador} ${admin.apellido_administrador}`;
        usuarioCorreo = admin.correo_administrador;
        rol = "administrador";
      }
    }

    // Si se encontro usuario valido
    if (rol && usuarioNombre && usuarioCorreo) {
      login({ nombre: usuarioNombre, correo: usuarioCorreo, rol });

      // Redireccion segun el rol
      setTimeout(() => {
        if (rol === "cliente") onNavigate("cuenta");
        else onNavigate("paneladmin");
      }, 300);
    } else {
      alert("Correo o contraseña incorrectos");
    }
  };

  return (
    <div className="d-flex" style={{ minHeight: "calc(100vh - 60px - 60px)" }}>
      {/* Fondo lateral */}
      <div
        className="d-none d-md-block"
        style={{
          flex: "0 0 40%",
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url('/images/banner/usuarios01.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: 0,
        }}
      ></div>

      {/* Formulario */}
      <div className="flex-fill d-flex justify-content-center align-items-center">
        <div
          className="cardSimple shadow p-4"
          style={{
            maxWidth: "400px",
            width: "100%",
            borderRadius: "1rem",
            marginLeft: "2rem",
          }}
        >
          <h2 className="text-center mb-4">Iniciar sesión</h2>
          <form onSubmit={handleSubmit}>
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
            <div className="d-flex justify-content-center">
              <button type="submit" className="btn btn-primary w-100 mt-3">
                Iniciar sesión
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
