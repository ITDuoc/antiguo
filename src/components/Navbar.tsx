import React from "react";
import { useUser } from "../context/UserContext";
import { useCart } from "../context/CartContext"; 

type Props = {
  onNavigate: (pagina: string) => void;
};

export default function Navbar({ onNavigate }: Props) {
  const { user, logout } = useUser();
  const { totalCantidad } = useCart(); 

  const handleCerrarSesion = () => {
    logout();
    onNavigate("inicio");
  };

  const esAdmin = user?.rol === "administrador";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <div className="container-fluid">
        <span className="navbar-brand fw-bold">LevelUp Gamer</span>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          {/* Navegación principal */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {!esAdmin && (
              <>
                <li className="nav-item">
                  <button className="btn btn-link nav-link" onClick={() => onNavigate("inicio")}>
                    Inicio
                  </button>
                </li>
                <li className="nav-item">
                  <button className="btn btn-link nav-link" onClick={() => onNavigate("productos")}>
                    Productos
                  </button>
                </li>
                <li className="nav-item">
                  <button className="btn btn-link nav-link" onClick={() => onNavigate("blog")}>
                    Blog
                  </button>
                </li>
              </>
            )}

            {esAdmin && (
              <li className="nav-item">
                <button
                  className="btn btn-link nav-link"
                  onClick={() => onNavigate("paneladmin")}
                >
                  Panel de Administrador
                </button>
              </li>
            )}
          </ul>

          {/* Dropdown de Cuenta y carrito */}
          <ul className="navbar-nav ms-auto align-items-center">
            {/* Carrito */}
            {!esAdmin && (
              <li className="nav-item me-3 position-relative">
                <button
                  className="btn btn-outline-light position-relative"
                  onClick={() => onNavigate("carrito")}
                >
                  <i className="bi bi-cart-fill"></i>
                  {totalCantidad > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {totalCantidad}
                    </span>
                  )}
                </button>
              </li>
            )}

            {/* Dropdown de Cuenta */}
            <li className="nav-item dropdown">
              <button
                className="btn btn-link nav-link dropdown-toggle"
                id="dropdownCuenta"
                data-bs-toggle="dropdown"
              >
                Cuenta
              </button>
              <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownCuenta">
                {!user && (
                  <>
                    <li>
                      <button className="dropdown-item" onClick={() => onNavigate("login")}>
                        Iniciar sesión
                      </button>
                    </li>
                    <li>
                      <button className="dropdown-item" onClick={() => onNavigate("registro")}>
                        Crear cuenta
                      </button>
                    </li>
                  </>
                )}
                {user && !esAdmin && (
                  <>
                    <li>
                      <button className="dropdown-item" onClick={() => onNavigate("cuenta")}>
                        Mi perfil
                      </button>
                    </li>
                    <li>
                      <button className="dropdown-item" onClick={handleCerrarSesion}>
                        Cerrar sesión
                      </button>
                    </li>
                  </>
                )}
                {user && esAdmin && (
                  <li>
                    <button className="dropdown-item" onClick={handleCerrarSesion}>
                      Cerrar sesión
                    </button>
                  </li>
                )}
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
