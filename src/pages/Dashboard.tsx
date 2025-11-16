import React, { useEffect, useRef } from "react";
import { ventas, detalleVentas, productos, clientes, categorias } from "../components/DatosSimulados";

interface CategoriaVentas {
  nombre: string;
  vendidos: number;
  color: string;
}

export default function Dashboard() {
  // Cards resumen
  const totalVentas = ventas.reduce((acc, v) => acc + v.total_venta, 0);
  const totalProductosVendidos = detalleVentas.reduce((acc, d) => acc + d.cantidad, 0);
  const totalClientes = clientes.length;

  // Datos categorias
  const colores = ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF", "#FF9F40"];
  const categoriasVendidas: CategoriaVentas[] = categorias
    .map((cat, i) => {
      const catProductos = productos.filter(p => p.id_categoria === cat.id_categoria).map(p => p.id_producto);
      const vendidos = detalleVentas
        .filter(d => catProductos.includes(d.id_producto))
        .reduce((acc, d) => acc + d.cantidad, 0);
      return { nombre: cat.nombre_categoria, vendidos, color: colores[i % colores.length] };
    })
    .sort((a, b) => b.vendidos - a.vendidos);

  // Ventas mensuales
  const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  const ventasMensuales = Array(12).fill(0);
  ventas.forEach(v => {
    const mes = new Date(v.fecha_venta).getMonth();
    ventasMensuales[mes] += v.total_venta;
  });

  // Mes con mayores ventas
  const maxVentas = Math.max(...ventasMensuales);
  const mesMayorVentasIndex = ventasMensuales.indexOf(maxVentas);
  const mesMayorVentas = meses[mesMayorVentasIndex];

  // Datos del mes con mas ventas
  const ventasDelMes = detalleVentas.filter(d => {
    const venta = ventas.find(v => v.id_venta === d.id_venta);
    if (!venta) return false;
    return new Date(venta.fecha_venta).getMonth() === mesMayorVentasIndex;
  });

  const totalArticulosMes = ventasDelMes.reduce((acc, d) => acc + d.cantidad, 0);
  const categoriaMasVendidaIndex = ventasDelMes.reduce((acc, d) => {
    const producto = productos.find(p => p.id_producto === d.id_producto);
    if (!producto) return acc;
    const catId = producto.id_categoria;
    acc[catId] = (acc[catId] || 0) + d.cantidad;
    return acc;
  }, {} as Record<number, number>);

  const idCatMasVendida = Object.entries(categoriaMasVendidaIndex as Record<number, number>).reduce(
    (prev: { id: number; cant: number }, curr: [string, number]) => {
      const [catIdStr, cantidad] = curr;
      return cantidad > prev.cant ? { id: parseInt(catIdStr), cant: cantidad } : prev;
    },
    { id: 0, cant: 0 }
  ).id;

  const categoriaMasVendida = categorias.find(c => c.id_categoria === idCatMasVendida)?.nombre_categoria ?? "-";

  const canvasBar = useRef<HTMLCanvasElement | null>(null);
  const canvasPie = useRef<HTMLCanvasElement | null>(null);

  // Dibujar grafico de barras
  useEffect(() => {
    const canvas = canvasBar.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    const barWidth = width / ventasMensuales.length - 10;

    ventasMensuales.forEach((v, i) => {
      const barHeight = (v / maxVentas) * (height - 40);
      ctx.fillStyle = "#6f42c1";
      ctx.fillRect(i * (barWidth + 10) + 10, height - barHeight - 20, barWidth, barHeight);

      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      // Nombre del mes
      ctx.fillText(meses[i], i * (barWidth + 10) + barWidth / 2 + 10, height - 5);
      // Total ventas sobre la barra
      ctx.fillText(v.toString(), i * (barWidth + 10) + barWidth / 2 + 10, height - barHeight - 25);
    });
  }, [ventasMensuales]);

  // Dibujar grafico de torta
  useEffect(() => {
    const canvas = canvasPie.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = Math.min(canvas.width, canvas.height);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const total = categoriasVendidas.reduce((acc, c) => acc + c.vendidos, 0);
    let startAngle = -0.5 * Math.PI;

    categoriasVendidas.forEach(cat => {
      const sliceAngle = (cat.vendidos / total) * 2 * Math.PI;
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, canvas.height / 2);
      ctx.arc(canvas.width / 2, canvas.height / 2, size / 2 - 20, startAngle, startAngle + sliceAngle);
      ctx.closePath();
      ctx.fillStyle = cat.color;
      ctx.fill();

      // Mostrar porcentaje
      const midAngle = startAngle + sliceAngle / 2;
      const textX = canvas.width / 2 + (size / 3) * Math.cos(midAngle);
      const textY = canvas.height / 2 + (size / 3) * Math.sin(midAngle);
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const porcentaje = ((cat.vendidos / total) * 100).toFixed(1) + "%";
      ctx.fillText(porcentaje, textX, textY);

      startAngle += sliceAngle;
    });
  }, [categoriasVendidas]);

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>

      {/* Cards resumen */}
      <div className="d-flex gap-3 mb-4">
        <div className="cardSimple p-3 flex-fill">
          <p>Total Ventas</p>
          <h3>${totalVentas}</h3>
        </div>
        <div className="cardSimple p-3 flex-fill">
          <p>Productos Vendidos</p>
          <h3>{totalProductosVendidos}</h3>
        </div>
        <div className="cardSimple p-3 flex-fill">
          <p>Clientes Registrados</p>
          <h3>{totalClientes}</h3>
        </div>
      </div>

      {/* Graficos */}
      <div className="d-flex gap-3 mb-3">
        {/* Grafico de barras */}
        <div className="cardSimple p-3 flex-fill">
          <h4>Ventas Mensuales</h4>
          <canvas ref={canvasBar} width={600} height={350} />
          {/* Card mes con mayor venta */}
          <div className="cardSimple p-3 mt-3">
            <strong>Mes con más ventas:</strong> {mesMayorVentas} <br />
            <strong>Monto total:</strong> ${maxVentas} <br />
            <strong>Total artículos vendidos:</strong> {totalArticulosMes} <br />
            <strong>Categoría más vendida:</strong> {categoriaMasVendida}
          </div>
        </div>

        {/* Grafico de torta */}
        <div className="cardSimple p-3 flex-fill">
          <h4>Ventas por Categoría</h4>
          <canvas ref={canvasPie} width={250} height={250} />
          {/* Card con leyenda separada */}
          <div className="cardSimple p-2 mt-3">
            <ul className="list-unstyled mb-0">
              {categoriasVendidas.map(cat => (
                <li key={cat.nombre} className="d-flex align-items-center mb-1">
                  <span
                    style={{
                      display: "inline-block",
                      width: 15,
                      height: 15,
                      backgroundColor: cat.color,
                      borderRadius: "50%",
                      marginRight: 10,
                    }}
                  ></span>
                  <span style={{ color: "#FFFFFF" }}>
                    {cat.nombre}: {cat.vendidos}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
