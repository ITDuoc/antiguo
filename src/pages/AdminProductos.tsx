import React, { useState } from "react";
import { productos as productosSimulados } from "../components/DatosSimulados";

interface Producto {
  id_producto: number;
  nombre_producto: string;
  precio: number;
  stock: number;
  estado_producto: boolean;
  id_categoria: number;
  id_marca: number;
  imagen_producto: string;
  descripcion_producto: string;
}

export default function AdminProductos() {
  // Estado que contiene todos los productos
  const [productos, setProductos] = useState<Producto[]>([...productosSimulados]);

  // Estado para mostrar u ocultar el modal
  const [showModal, setShowModal] = useState(false);
  // Estado para el producto que se esta editando
  const [editProducto, setEditProducto] = useState<Producto | null>(null);
  // Estado para un nuevo producto que se va a agregar
  const [nuevoProducto, setNuevoProducto] = useState<Producto>({
    id_producto: Date.now(),
    nombre_producto: "",
    precio: 0,
    stock: 0,
    estado_producto: true,
    id_categoria: 0,
    id_marca: 0,
    imagen_producto: "",
    descripcion_producto: "",
  });
  // Estado para manejar errores de validacion por campo
  const [errores, setErrores] = useState<Record<string, string>>({});

  // Validacion de producto
  const validarProducto = (producto: Producto) => {
    const nuevoErrores: Record<string, string> = {};
    let valido = true;

    if (!producto.nombre_producto) { nuevoErrores.nombre_producto = "Nombre obligatorio"; valido = false; }
    if (producto.precio <= 0) { nuevoErrores.precio = "Precio debe ser positivo"; valido = false; }
    if (producto.stock < 0) { nuevoErrores.stock = "Stock debe ser 0 o mayor"; valido = false; }
    if (!producto.descripcion_producto) { nuevoErrores.descripcion_producto = "Descripción obligatoria"; valido = false; }

    setErrores(nuevoErrores);
    return valido;
  };

  // Abrir modal para editar producto
  const handleEditar = (producto: Producto) => {
    setEditProducto(producto);
    setErrores({});
    setShowModal(true);
  };

  // Guardar cambios de producto editado
  const handleGuardar = () => {
    if (editProducto && validarProducto(editProducto)) {
      setProductos(prev =>
        prev.map(p => (p.id_producto === editProducto.id_producto ? editProducto : p))
      );
      setEditProducto(null);
      setShowModal(false);
    }
  };

  // Agregar nuevo producto
  const handleAgregar = () => {
    if (validarProducto(nuevoProducto)) {
      setProductos(prev => [...prev, { ...nuevoProducto, id_producto: Date.now() }]);
      setNuevoProducto({
        id_producto: Date.now(),
        nombre_producto: "",
        precio: 0,
        stock: 0,
        estado_producto: true,
        id_categoria: 0,
        id_marca: 0,
        imagen_producto: "",
        descripcion_producto: "",
      });
      setShowModal(false);
    }
  };

  // Eliminar producto
  const handleEliminar = (id: number) => {
    setProductos(prev => prev.filter(p => p.id_producto !== id));
  };

  return (
    <div className="container mt-4">
      {/* Titulo */}
      <h2 className="mb-3">Gestión de Productos</h2>

      {/* Boton para agregar nuevo producto */}
      <button
        className="btn btn-primary mb-3"
        onClick={() => {
          setNuevoProducto({
            id_producto: Date.now(),
            nombre_producto: "",
            precio: 0,
            stock: 0,
            estado_producto: true,
            id_categoria: 0,
            id_marca: 0,
            imagen_producto: "",
            descripcion_producto: "",
          });
          setShowModal(true);
          setEditProducto(null);
          setErrores({});
        }}
      >
        Agregar Producto
      </button>

      {/* Tabla de productos dentro de cardSimple */}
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
                <th>Precio</th>
                <th>Stock</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map(p => (
                <tr key={p.id_producto}>
                  <td>{p.nombre_producto}</td>
                  <td>${p.precio}</td>
                  <td>{p.stock}</td>
                  <td>{p.estado_producto ? "Activo" : "Inactivo"}</td>
                  <td>
                    <button className="btn btn-sm btn-secondary me-2" onClick={() => handleEditar(p)}>Editar</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleEliminar(p.id_producto)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal para agregar o editar producto */}
      {showModal && (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.7)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content cardSimple p-3">
              <h5>{editProducto ? "Editar Producto" : "Agregar Producto"}</h5>

              {/* Campos del producto */}
              <div className="mb-2">
                <label>Nombre</label>
                <input
                  type="text"
                  className={`form-control ${errores.nombre_producto ? "is-invalid" : ""}`}
                  value={editProducto?.nombre_producto ?? nuevoProducto.nombre_producto}
                  onChange={e => {
                    if (editProducto) setEditProducto({ ...editProducto, nombre_producto: e.target.value });
                    else setNuevoProducto({ ...nuevoProducto, nombre_producto: e.target.value });
                  }}
                />
                {errores.nombre_producto && <div className="invalid-feedback">{errores.nombre_producto}</div>}
              </div>

              <div className="mb-2">
                <label>Precio</label>
                <input
                  type="number"
                  min={0}
                  className={`form-control ${errores.precio ? "is-invalid" : ""}`}
                  value={editProducto?.precio ?? nuevoProducto.precio}
                  onChange={e => {
                    const valor = Number(e.target.value);
                    if (editProducto) setEditProducto({ ...editProducto, precio: valor });
                    else setNuevoProducto({ ...nuevoProducto, precio: valor });
                  }}
                />
                {errores.precio && <div className="invalid-feedback">{errores.precio}</div>}
              </div>

              <div className="mb-2">
                <label>Stock</label>
                <input
                  type="number"
                  min={0}
                  className={`form-control ${errores.stock ? "is-invalid" : ""}`}
                  value={editProducto?.stock ?? nuevoProducto.stock}
                  onChange={e => {
                    const valor = Number(e.target.value);
                    if (editProducto) setEditProducto({ ...editProducto, stock: valor });
                    else setNuevoProducto({ ...nuevoProducto, stock: valor });
                  }}
                />
                {errores.stock && <div className="invalid-feedback">{errores.stock}</div>}
              </div>

              <div className="mb-2">
                <label>Estado</label>
                <select
                  className="form-control"
                  value={editProducto?.estado_producto ?? nuevoProducto.estado_producto ? "true" : "false"}
                  onChange={e => {
                    const valor = e.target.value === "true";
                    if (editProducto) setEditProducto({ ...editProducto, estado_producto: valor });
                    else setNuevoProducto({ ...nuevoProducto, estado_producto: valor });
                  }}
                >
                  <option value="true">Activo</option>
                  <option value="false">Inactivo</option>
                </select>
              </div>

              <div className="mb-2">
                <label>Descripción</label>
                <textarea
                  className={`form-control ${errores.descripcion_producto ? "is-invalid" : ""}`}
                  value={editProducto?.descripcion_producto ?? nuevoProducto.descripcion_producto}
                  onChange={e => {
                    if (editProducto) setEditProducto({ ...editProducto, descripcion_producto: e.target.value });
                    else setNuevoProducto({ ...nuevoProducto, descripcion_producto: e.target.value });
                  }}
                />
                {errores.descripcion_producto && <div className="invalid-feedback">{errores.descripcion_producto}</div>}
              </div>

              {/* Botones del modal */}
              <div className="d-flex justify-content-end mt-3">
                <button className="btn btn-secondary me-2" onClick={() => setShowModal(false)}>Cancelar</button>
                <button className="btn btn-primary" onClick={editProducto ? handleGuardar : handleAgregar}>
                  {editProducto ? "Guardar cambios" : "Agregar producto"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
