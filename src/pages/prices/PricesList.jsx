import { useEffect, useState } from "react";
import { api } from "../../lib/api";

export default function PricesList() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/prices");
        setRows(data || []);
      } catch (err) {
        console.error("Error cargando precios:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p>Cargando…</p>;

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Precios de la Energía</h3>
      </div>

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Fecha</th>
              <th>$/kWh</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center">
                  No hay precios registrados
                </td>
              </tr>
            ) : (
              rows.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.date?.slice(0, 10)}</td>
                  <td>{p.price_per_kwh}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


// export default function PricesList() {
//   // Datos quemados (mock)
//   const prices = [
//     { id: 1, date: "2025-09-01", price_per_kwh: 48 },
//     { id: 2, date: "2025-09-05", price_per_kwh: 50 },
//     { id: 3, date: "2025-09-10", price_per_kwh: 47 },
//   ];

//   return (
//     <div className="container">
//       <h3 className="mb-3">Precios de la Energía</h3>
//       <p className="text-muted">
//         Consulta de precios públicos históricos del kWh.
//       </p>

//       <div className="table-responsive">
//         <table className="table table-striped">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Fecha</th>
//               <th>$/kWh</th>
//             </tr>
//           </thead>
//           <tbody>
//             {prices.map((p) => (
//               <tr key={p.id}>
//                 <td>{p.id}</td>
//                 <td>{p.date}</td>
//                 <td>{p.price_per_kwh}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <div className="alert alert-info mt-4">
//         Aquí se podrían mostrar gráficos de tendencias en una siguiente
//         versión (ej: precios promedio en el tiempo).
//       </div>
//     </div>
//   );
// }
