import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../lib/api";

console.log("API URL:", import.meta.env.VITE_API_URL);

export default function ProductionForm() {
  const { id } = useParams();
  const edit = !!id;
  const nav = useNavigate();

  const [form, setForm] = useState({
    energy_produced_kwh: "",
    used_kwh: "",
    consumed_kwh: "",
  });
  const [loading, setLoading] = useState(edit);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (edit) {
      api.get(`/productions/${id}`).then(({ data }) => {
        setForm({
          energy_produced_kwh: data.energy_produced_kwh || "",
          used_kwh: data.used_kwh || "",
          consumed_kwh: data.consumed_kwh || "",
        });
        setLoading(false);
      });
    }
  }, [edit, id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (edit) {
        await api.put(`/productions/${id}`, form);
      } else {
        await api.post("/productions", form);
      }
      setSuccess(true);
      setTimeout(() => {
        nav("/productions");
      }, 1200);
    } catch (err) {
      console.error("Error guardando producción:", err);
    }
  };

  if (loading) return <p>Cargando…</p>;

  return (
    <div className="container">
      <h3 className="mb-3">{edit ? "Editar" : "Nuevo"} registro</h3>

      {success && (
        <div className="alert alert-success"> Registro guardado con éxito</div>
      )}

      <form onSubmit={submit} className="row g-3">
        <div className="col-md-4">
          <label className="form-label">Producido (kWh)</label>
          <input
            type="number"
            className="form-control"
            value={form.energy_produced_kwh}
            onChange={(e) =>
              setForm((f) => ({ ...f, energy_produced_kwh: e.target.value }))
            }
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Usado (kWh)</label>
          <input
            type="number"
            className="form-control"
            value={form.used_kwh}
            onChange={(e) =>
              setForm((f) => ({ ...f, used_kwh: e.target.value }))
            }
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Consumido (kWh)</label>
          <input
            type="number"
            className="form-control"
            value={form.consumed_kwh}
            onChange={(e) =>
              setForm((f) => ({ ...f, consumed_kwh: e.target.value }))
            }
          />
        </div>
        <div className="col-12">
          <button className="btn btn-dark">Guardar</button>
        </div>
      </form>
    </div>
  );
}


// import { Link } from "react-router-dom";

// export default function OrdersList() {
//   // Datos quemados (mock)
//   const rows = [
//     { id: 1, offer_id: 2, quantity_kwh: 50, total_price: 2250, status: "pendiente" },
//     { id: 2, offer_id: 1, quantity_kwh: 30, total_price: 1500, status: "aprobada" },
//   ];

//   return (
//     <div className="container">
//       <div className="d-flex justify-content-between align-items-center mb-3">
//         <h3>Órdenes</h3>
//         <Link to="/orders/new" className="btn btn-dark">
//           Nueva orden
//         </Link>
//       </div>

//       <div className="table-responsive">
//         <table className="table table-striped">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Oferta</th>
//               <th>Cantidad (kWh)</th>
//               <th>Total ($)</th>
//               <th>Estado</th>
//             </tr>
//           </thead>
//           <tbody>
//             {rows.map((r) => (
//               <tr key={r.id}>
//                 <td>{r.id}</td>
//                 <td>{r.offer_id}</td>
//                 <td>{r.quantity_kwh}</td>
//                 <td>{r.total_price}</td>
//                 <td>{r.status}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
