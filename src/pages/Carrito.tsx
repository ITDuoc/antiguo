import React from "react";
import { useUser } from "../context/UserContext";
import { useCart } from "../context/CartContext";

type Props = {
  onNavigate: (pagina: string) => void;
};

export default function Carrito({ onNavigate }: Props) {
  const { user } = useUser();
  const { carrito, eliminarProducto, actualizarCantidad, vaciarCarrito } = useCart();

  if (!user) return <p className="text-center mt-4">Debes iniciar sesión</p>;
  if (carrito.length === 0)
    return (
      <div className="container mt-4">
        <p>Tu carrito está vacío.</p>
      </div>
    );

  const totalCarrito = carrito.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="container mt-4">
      <h1 className="mb-4 text-center">Mi Carrito</h1>

      <div className="list-group mb-3">
        {carrito.map((item) => (
          <div
            key={item.producto.id_producto}
            className="list-group-item cardSimple d-flex justify-content-between align-items-center mb-3"
          >
            <div className="d-flex align-items-center">
              <img
                src={item.producto.imagen_producto}
                alt={item.producto.nombre_producto}
                className="rounded"
                style={{
                  width: 80,
                  height: 80,
                  objectFit: "cover",
                  marginRight: "1rem",
                  border: "2px solid var(--color-morado)",
                }}
              />
              <div>
                <h5 className="mb-1 text-violeta">{item.producto.nombre_producto}</h5>
                <p className="mb-0">Precio: ${item.producto.precio.toLocaleString()}</p>
                <p className="mb-0">Subtotal: ${item.total.toLocaleString()}</p>
              </div>
            </div>

            <div className="d-flex flex-column align-items-end me-3">
              <div className="d-flex mb-2 gap-2">
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() =>
                    actualizarCantidad(item.producto.id_producto, item.cantidad - 1)
                  }
                >
                  -
                </button>
                <span className="px-2">{item.cantidad}</span>
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() =>
                    actualizarCantidad(item.producto.id_producto, item.cantidad + 1)
                  }
                >
                  +
                </button>
              </div>

              <button
                className="btn btn-danger btn-sm mt-1"
                onClick={() => eliminarProducto(item.producto.id_producto)}
                title="Eliminar"
              >
                <i className="bi bi-trash-fill"></i>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total y boton de pago */}
      <div className="d-flex justify-content-between align-items-center mt-3 p-3 cardSimple">
        <h4 className="mb-0">Total: ${totalCarrito.toLocaleString()}</h4>
        <button
          className="btn btn-primary"
          onClick={() => {
            vaciarCarrito();
            onNavigate("pagorealizado");
          }}
        >
          Proceder al Pago
        </button>
      </div>
    </div>
  );
}
