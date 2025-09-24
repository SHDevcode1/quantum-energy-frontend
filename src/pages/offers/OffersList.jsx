import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";

export default function OffersList() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/offers");
        setRows(data?.items || data || []); // depende de cómo devuelva el back
      } catch (err) {
        console.error("Error cargando ofertas:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p>Cargando…</p>;

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Ofertas</h3>
        <Link to="/offers/new" className="btn btn-dark">
          Nueva oferta
        </Link>
      </div>

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Total kWh</th>
              <th>$/kWh</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center">
                  No hay ofertas registradas
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.total_amount_kwh}</td>
                  <td>{r.price_per_kwh}</td>
                  <td>{r.offer_status}</td>
                  <td className="text-end">
                    <Link
                      className="btn btn-sm btn-outline-secondary me-2"
                      to={`/offers/${r.id}/edit`}
                    >
                      Editar
                    </Link>
                    <Link
                      className="btn btn-sm btn-primary"
                      to={`/orders/new?offer=${r.id}`}
                    >
                      Comprar
                    </Link>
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


    // Mock Quemados

// import { Link } from "react-router-dom";

// export default function OffersList() {
//   // Datos de prueba (quemados)
//   const rows = [
//     { id: 1, total_amount_kwh: 100, price_per_kwh: 50, offer_status: "activa" },
//     { id: 2, total_amount_kwh: 200, price_per_kwh: 45, offer_status: "pausada" },
//     { id: 3, total_amount_kwh: 300, price_per_kwh: 55, offer_status: "cerrada" },
//   ];

//   return (
//     <div className="container">
//       <div className="d-flex justify-content-between align-items-center mb-3">
//         <h3>Ofertas</h3>
//         <Link to="/offers/new" className="btn btn-dark">
//           Nueva oferta
//         </Link>
//       </div>

//       <div className="table-responsive">
//         <table className="table table-striped">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Total kWh</th>
//               <th>$/kWh</th>
//               <th>Status</th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             {rows.map((r) => (
//               <tr key={r.id}>
//                 <td>{r.id}</td>
//                 <td>{r.total_amount_kwh}</td>
//                 <td>{r.price_per_kwh}</td>
//                 <td>{r.offer_status}</td>
//                 <td className="text-end">
//                   <Link
//                     className="btn btn-sm btn-outline-secondary me-2"
//                     to={`/offers/${r.id}/edit`}
//                   >
//                     Editar
//                   </Link>
//                   <Link
//                     className="btn btn-sm btn-primary"
//                     to={`/orders/new?offer=${r.id}`}
//                   >
//                     Comprar
//                   </Link>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
