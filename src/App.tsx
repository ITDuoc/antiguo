import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Inicio from "./pages/Inicio";
import Productos from "./pages/Productos";
import Blog from "./pages/Blog";
import Cuenta from "./pages/Cuenta";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import PanelAdmin from "./pages/PanelAdmin";
import Carrito from "./pages/Carrito";
import PagoRealizado from "./pages/PagoRealizado";

function App() {
  const [paginaActual, setPaginaActual] = useState("inicio");

  const renderPagina = () => {
    switch (paginaActual) {
      case "productos":
        return <Productos />;
      case "blog":
        return <Blog />;
      case "cuenta":
        return <Cuenta />;
      case "login":
        return <Login onNavigate={setPaginaActual} />;
      case "registro":
        return <Registro onNavigate={setPaginaActual} />;
      case "paneladmin":
        return <PanelAdmin />;
      case "carrito":
        return <Carrito onNavigate={setPaginaActual} />;
      case "pagorealizado":
        return <PagoRealizado onNavigate={setPaginaActual} />;
      default:
        return <Inicio />;
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar onNavigate={setPaginaActual} />
      <main className="flex-grow-1">{renderPagina()}</main>
      <Footer />
    </div>
  );
}

export default App;
