import { useState } from "react";
import Dashboard from "./Dashboard";
import AdminUsuarios from "./AdminUsuarios";
import AdminProductos from "./AdminProductos";
import "../styles/theme.css";

type Seccion = "dashboard" | "usuarios" | "productos";

export default function PanelAdmin() {
  const [seccionActiva, setSeccionActiva] = useState<Seccion>("dashboard");

  return (
    <div className="d-flex" style={{ minHeight: "calc(100vh - 60px)" }}>
      {/* Sidebar */}
      <div
        className="cardSimple p-3"
        style={{
          width: "200px",
          backgroundColor: "#1e1e1e",
          borderRight: "2px solid #510080",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <button
          className="btn btn-primary w-100"
          onClick={() => setSeccionActiva("dashboard")}
        >
          Dashboard
        </button>
        <button
          className="btn btn-primary w-100"
          onClick={() => setSeccionActiva("usuarios")}
        >
          Gestión Usuarios
        </button>
        <button
          className="btn btn-primary w-100"
          onClick={() => setSeccionActiva("productos")}
        >
          Gestión Productos
        </button>
      </div>

      {/* Contenido de la seccion */}
      <div className="flex-fill p-3">
        {seccionActiva === "dashboard" && <Dashboard />}
        {seccionActiva === "usuarios" && <AdminUsuarios />}
        {seccionActiva === "productos" && <AdminProductos />}
      </div>
    </div>
  );
}
