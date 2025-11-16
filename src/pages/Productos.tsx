import React, { useState } from "react";
import { productos, marcas, categorias, type Producto } from "../components/DatosSimulados";
import { useUser } from "../context/UserContext";
import { useCart } from "../context/CartContext";

// Pagina principal de productos
export default function Productos() {
  const { user } = useUser(); // Obtener usuario logueado
  const { agregarProducto } = useCart(); // Funcion global para agregar al carrito

  const [busqueda, setBusqueda] = useState<string>(""); // Texto de busqueda
  const [ordenPrecio, setOrdenPrecio] = useState<string>("ninguno"); // Orden de precio
  const [categoriasSeleccionadas, setCategoriasSeleccionadas] = useState<string[]>([]); // Filtros de categorias
  const [marcasSeleccionadas, setMarcasSeleccionadas] = useState<string[]>([]); // Filtros de marcas

  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null); // Producto en detalle
  const [cantidad, setCantidad] = useState<number>(1); // Cantidad para agregar al carrito

  const [mensaje, setMensaje] = useState<string | null>(null); // Estado para mostrar notificación tipo toast

  // --- Preparar filtros activos ---
  const categoriasActivas = categorias.filter(c => c.estado_categoria).map(c => c.nombre_categoria);
  const marcasActivas = marcas.filter(m => m.estado_marca).map(c => c.nombre_marca);

  // --- Filtrar productos segun busqueda y filtros ---
  const productosFiltrados = productos
    .filter(p => {
      const categoria = categorias.find(c => c.id_categoria === p.id_categoria);
      const marca = marcas.find(m => m.id_marca === p.id_marca);
      const coincideCategoria =
        categoriasSeleccionadas.length === 0 ||
        (categoria && categoriasSeleccionadas.includes(categoria.nombre_categoria));
      const coincideMarca =
        marcasSeleccionadas.length === 0 ||
        (marca && marcasSeleccionadas.includes(marca.nombre_marca));
      const coincideBusqueda = p.nombre_producto.toLowerCase().includes(busqueda.toLowerCase());
      return coincideCategoria && coincideMarca && coincideBusqueda;
    })
    .sort((a, b) => {
      if (ordenPrecio === "asc") return a.precio - b.precio;
      if (ordenPrecio === "desc") return b.precio - a.precio;
      return 0;
    });

  // --- Funcion para manejar seleccion/des-selección de filtros ---
  const handleCheckbox = (
    valor: string,
    arr: string[],
    setArr: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (arr.includes(valor)) setArr(arr.filter(v => v !== valor));
    else setArr([...arr, valor]);
  };

  // --- Funciones para manejar cantidad ---
  const aumentarCantidad = () => setCantidad(cantidad + 1);
  const disminuirCantidad = () => setCantidad(cantidad > 1 ? cantidad - 1 : 1);

  // --- Funcion para agregar producto al carrito ---
  const agregarAlCarrito = () => {
    if (!user) {
      setMensaje("Debes iniciar sesión para agregar al carrito"); // Mostrar mensaje si no hay usuario
      setTimeout(() => setMensaje(null), 3000); // Ocultar mensaje despues de 3 segundos
      return;
    }

    if (!productoSeleccionado) return;

    // --- Usar la función global del contexto ---
    agregarProducto(productoSeleccionado, cantidad);

    console.log(`Agregando al carrito: ${productoSeleccionado.nombre_producto} x${cantidad}`);
    setMensaje(`Agregaste ${cantidad} ${productoSeleccionado.nombre_producto} al carrito`);
    setTimeout(() => setMensaje(null), 3000); // Ocultar mensaje automáticamente
  };

  // --- Vista de detalle de producto ---
  if (productoSeleccionado) {
    const marca = marcas.find(m => m.id_marca === productoSeleccionado.id_marca)?.nombre_marca;
    const categoria = categorias.find(c => c.id_categoria === productoSeleccionado.id_categoria)?.nombre_categoria;

    return (
      <div className="container mt-4">
        {/* Boton para volver al listado */}
        <button className="btn btn-secondary mb-3" onClick={() => setProductoSeleccionado(null)}>
          Volver
        </button>
        <div className="row">
          {/* Imagen del producto */}
          <div className="col-md-6">
            <img
              src={productoSeleccionado.imagen_producto}
              alt={productoSeleccionado.nombre_producto}
              className="img-fluid"
            />
          </div>

          {/* Detalles del producto */}
          <div className="col-md-6">
            <h2>{productoSeleccionado.nombre_producto}</h2>
            <p className="text-muted">{marca}</p>
            <p className="small">{categoria}</p>
            <p>{productoSeleccionado.descripcion_producto}</p>
            <h4 className="fw-bold">${productoSeleccionado.precio.toLocaleString()}</h4>

            {/* Selector de cantidad */}
            <div className="d-flex align-items-center my-3">
              <button className="btn btn-outline-secondary" onClick={disminuirCantidad}>-</button>
              <span className="mx-3">{cantidad}</span>
              <button className="btn btn-outline-secondary" onClick={aumentarCantidad}>+</button>
            </div>

            {/* Boton agregar al carrito */}
            <button className="btn btn-primary mt-3" onClick={agregarAlCarrito}>
              Agregar {cantidad} al carrito
            </button>
          </div>
        </div>

        {/* Toast de notificacion */}
        {mensaje && (
          <div
            className="toast show toast-custom position-fixed bottom-0 end-0 m-3"
            role="alert"
            style={{ zIndex: 9999 }}
          >
            <div className="toast-header">
              <strong className="me-auto">Notificación</strong>
              <button
                type="button"
                className="btn-close btn-close-white"
                onClick={() => setMensaje(null)}
              ></button>
            </div>
            <div className="toast-body">{mensaje}</div>
          </div>
        )}
      </div>
    );
  }

  // --- Vista de listado de productos ---
  return (
    <div className="container mt-4">
      <h1 className="mb-4 text-center">Productos</h1>

      {/* Barra de busqueda y orden */}
      <div className="row mb-3">
        <div className="col-md-8 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar productos..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />
        </div>
        <div className="col-md-4 mb-2">
          <select
            className="form-select"
            value={ordenPrecio}
            onChange={e => setOrdenPrecio(e.target.value)}
          >
            <option value="ninguno">Ordenar por precio</option>
            <option value="asc">Menor a Mayor</option>
            <option value="desc">Mayor a Menor</option>
          </select>
        </div>
      </div>

      <div className="row">
        {/* Filtros */}
        <div className="col-lg-3 mb-3">
          <div className="cardSimple p-3 sticky-top" style={{ top: "80px", height: "500px", overflowY: "auto" }}>
            <h5>Filtros</h5>

            <div className="mb-3">
              <strong>Categoría</strong>
              {categoriasActivas.map(cat => (
                <div className="form-check" key={cat}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    value={cat}
                    checked={categoriasSeleccionadas.includes(cat)}
                    onChange={() =>
                      handleCheckbox(cat, categoriasSeleccionadas, setCategoriasSeleccionadas)
                    }
                    id={`cat-${cat}`}
                  />
                  <label className="form-check-label" htmlFor={`cat-${cat}`}>
                    {cat}
                  </label>
                </div>
              ))}
            </div>

            <div className="mb-3">
              <strong>Marca</strong>
              {marcasActivas.map(marca => (
                <div className="form-check" key={marca}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    value={marca}
                    checked={marcasSeleccionadas.includes(marca)}
                    onChange={() =>
                      handleCheckbox(marca, marcasSeleccionadas, setMarcasSeleccionadas)
                    }
                    id={`marca-${marca}`}
                  />
                  <label className="form-check-label" htmlFor={`marca-${marca}`}>
                    {marca}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Listado de productos */}
        <div className="col-lg-9">
          <div className="row">
            {productosFiltrados.length === 0 ? (
              <p>No se encontraron productos con los filtros o búsqueda.</p>
            ) : (
              productosFiltrados.map(prod => {
                const marca = marcas.find(m => m.id_marca === prod.id_marca)?.nombre_marca;
                const categoria = categorias.find(c => c.id_categoria === prod.id_categoria)?.nombre_categoria;

                return (
                  <div key={prod.id_producto} className="col-6 col-lg-4 mb-4">
                    <div
                      className="card h-100 text-center"
                      style={{ cursor: "pointer" }}
                      onClick={() => setProductoSeleccionado(prod)}
                    >
                      <img
                        src={prod.imagen_producto}
                        className="card-img-top"
                        alt={prod.nombre_producto}
                      />
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title">{prod.nombre_producto}</h5>
                        <p className="mb-1">{marca}</p>
                        <p className="small mb-2">{categoria}</p>
                        <p className="card-text fw-bold">${prod.precio.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Toast de notificacion para listado */}
      {mensaje && (
        <div
          className="toast show toast-custom position-fixed bottom-0 end-0 m-3"
          role="alert"
          style={{ zIndex: 9999 }}
        >
          <div className="toast-header">
            <strong className="me-auto">Notificación</strong>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={() => setMensaje(null)}
            ></button>
          </div>
          <div className="toast-body">{mensaje}</div>
        </div>
      )}
    </div>
  );
}
