import React, { useEffect } from "react";
import { useCart } from "../context/CartContext";

type Props = {
  onNavigate: (pagina: string) => void;
};

export default function PagoRealizado({ onNavigate }: Props) {
  const { carrito, eliminarProducto } = useCart();

  // Limpiar carrito al entrar a esta pagina
  useEffect(() => {
    carrito.forEach((item) => eliminarProducto(item.producto.id_producto));
  }, []); // Solo se ejecuta una vez al cargar la pagina

  return (
    <div className="container mt-5 text-center">
      <div className="cardSimple shadow p-5 mx-auto" style={{ maxWidth: "500px" }}>
        <h1 className="mb-3 text-success">
          <i className="bi "></i> ¡Pago realizado con éxito!
        </h1>
        <p className="fs-5">Gracias por tu compra. Tu pedido está siendo procesado.</p>

        <button
          className="btn btn-primary mt-4 px-4"
          onClick={() => onNavigate("inicio")}
        >
          Volver al inicio
        </button>
      </div>
    </div>
  );
}
