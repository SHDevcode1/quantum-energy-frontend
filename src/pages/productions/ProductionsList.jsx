import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";

export default function ProductionsList() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/productions");
        setRows(data || []);
      } catch (err) {
        console.error("Error cargando producciones:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p>Cargando…</p>;

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Producción / Consumo</h3>
        <Link to="/productions/new" className="btn btn-dark">
          Nuevo registro
        </Link>
      </div>

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Producido (kWh)</th>
              <th>Usado (kWh)</th>
              <th>Consumido (kWh)</th>
              <th>Fecha</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center">
                  No hay registros
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.energy_produced_kwh}</td>
                  <td>{r.used_kwh}</td>
                  <td>{r.consumed_kwh}</td>
                  <td>{r.created_at?.slice(0, 10)}</td>
                  <td className="text-end">
                    <Link
                      className="btn btn-sm btn-outline-secondary me-2"
                      to={`/productions/${r.id}/edit`}
                    >
                      Editar
                    </Link>
                    {r.energy_produced_kwh - r.consumed_kwh > 0 && (
                      <Link
                        className="btn btn-sm btn-success"
                        to="/offers/new"
                        state={{
                          fromProductionExcess:
                            r.energy_produced_kwh - r.consumed_kwh,
                        }}
                      >
                        Crear oferta
                      </Link>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


// import { Link } from "react-router-dom";

// export default function ProductionsList() {
//   const rows = [
//     { id: 1, produced_kwh: 120, consumed_kwh: 80, net: 40, date: "2025-09-01" },
//     { id: 2, produced_kwh: 200, consumed_kwh: 150, net: 50, date: "2025-09-05" },
//     { id: 3, produced_kwh: 90, consumed_kwh: 100, net: -10, date: "2025-09-10" },
//   ];

//   return (
//     <div className="container">
//       <div className="d-flex justify-content-between align-items-center mb-3">
//         <h3>Producción / Consumo</h3>
//         <Link to="/productions/new" className="btn btn-dark">
//           Nuevo registro
//         </Link>
//       </div>

//       <div className="table-responsive">
//         <table className="table table-striped">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Producido (kWh)</th>
//               <th>Consumido (kWh)</th>
//               <th>Excedente Neto</th>
//               <th>Fecha</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {rows.map((r) => (
//               <tr key={r.id}>
//                 <td>{r.id}</td>
//                 <td>{r.produced_kwh}</td>
//                 <td>{r.consumed_kwh}</td>
//                 <td>{r.net}</td>
//                 <td>{r.date}</td>
//                 <td className="text-end">
//                   <Link
//                     className="btn btn-sm btn-outline-secondary"
//                     to={`/productions/${r.id}/edit`}
//                   >
//                     Editar
//                   </Link>
//                   {r.net > 0 && (
//                     <Link
//                       className="btn btn-sm btn-success ms-2"
//                       to="/offers/new"
//                       state={{ fromProductionExcess: r.net }}
//                     >
//                       Crear oferta
//                     </Link>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
