import { useEffect, useState } from "react";
import { api } from "../../lib/api";

export default function Simulate() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/market");
        setData(data);
      } catch (err) {
        console.error("Error cargando mercado:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p>Cargando…</p>;
  if (!data) return <p>No hay datos de mercado</p>;

  return (
    <div className="container">
      <h3 className="mb-4">Simulación de Mercado</h3>

      <div className="row">
        <div className="col-md-6">
          <h5> Ofertas</h5>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Total kWh</th>
                <th>$/kWh</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.offers?.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.total_amount_kwh}</td>
                  <td>{o.price_per_kwh}</td>
                  <td>{o.offer_status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="col-md-6">
          <h5>Órdenes</h5>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Oferta</th>
                <th>Cantidad</th>
                <th>Total ($)</th>
              </tr>
            </thead>
            <tbody>
              {data.orders?.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.offer_id}</td>
                  <td>{o.quantity_kwh}</td>
                  <td>{o.total_price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="alert alert-info mt-4">
         Esta simulación cruza órdenes con ofertas según disponibilidad.
      </div>
    </div>
  );
}



// export default function Simulate() {
//   // Datos quemados (mock)
//   const offers = [
//     { id: 1, total_amount_kwh: 100, price_per_kwh: 50, status: "activa" },
//     { id: 2, total_amount_kwh: 200, price_per_kwh: 45, status: "activa" },
//   ];

//   const orders = [
//     { id: 1, offer_id: 1, quantity_kwh: 50, total_price: 2500, status: "pendiente" },
//     { id: 2, offer_id: 2, quantity_kwh: 100, total_price: 4500, status: "pendiente" },
//   ];

//   return (
//     <div className="container">
//       <h3 className="mb-4">Simulación de Mercado</h3>

//       <div className="row">
//         <div className="col-md-6">
//           <h5>Ofertas disponibles</h5>
//           <table className="table table-striped">
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>Total kWh</th>
//                 <th>$/kWh</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {offers.map((o) => (
//                 <tr key={o.id}>
//                   <td>{o.id}</td>
//                   <td>{o.total_amount_kwh}</td>
//                   <td>{o.price_per_kwh}</td>
//                   <td>{o.status}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         <div className="col-md-6">
//           <h5>🛒 Órdenes pendientes</h5>
//           <table className="table table-striped">
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>ID Oferta</th>
//                 <th>Cantidad</th>
//                 <th>Total ($)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {orders.map((o) => (
//                 <tr key={o.id}>
//                   <td>{o.id}</td>
//                   <td>{o.offer_id}</td>
//                   <td>{o.quantity_kwh}</td>
//                   <td>{o.total_price}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       <div className="alert alert-info mt-4">
//         Simulación: cada orden busca emparejarse con la oferta correspondiente
//         según el <strong>ID Oferta</strong>.
//       </div>
//     </div>
//   );
// }
