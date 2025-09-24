import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { api } from "../../lib/api";

export default function OrderForm() {
  const [params] = useSearchParams();
  const nav = useNavigate();

  const offerFromQuery = params.get("offer");

  const [form, setForm] = useState({
    offer_id: offerFromQuery || "",
    quantity_kwh: "",
    total_price: "",
    status: "pendiente",
  });

  const [success, setSuccess] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/orders", form);
      setSuccess(true);
      setTimeout(() => {
        nav("/orders");
      }, 1200);
    } catch (err) {
      console.error("Error guardando orden:", err);
    }
  };

  return (
    <div className="container">
      <h3 className="mb-3">Nueva orden</h3>

      {success && (
        <div className="alert alert-success"> Orden guardada con éxito</div>
      )}

      <form onSubmit={submit} className="row g-3">
        <div className="col-md-3">
          <label className="form-label">ID Oferta</label>
          <input
            className="form-control"
            value={form.offer_id}
            onChange={(e) =>
              setForm((f) => ({ ...f, offer_id: e.target.value }))
            }
          />
        </div>
        <div className="col-md-3">
          <label className="form-label">Cantidad (kWh)</label>
          <input
            type="number"
            className="form-control"
            value={form.quantity_kwh}
            onChange={(e) =>
              setForm((f) => ({ ...f, quantity_kwh: e.target.value }))
            }
          />
        </div>
        <div className="col-md-3">
          <label className="form-label">Total ($)</label>
          <input
            type="number"
            className="form-control"
            value={form.total_price}
            onChange={(e) =>
              setForm((f) => ({ ...f, total_price: e.target.value }))
            }
          />
        </div>
        <div className="col-md-3">
          <label className="form-label">Estado</label>
          <select
            className="form-select"
            value={form.status}
            onChange={(e) =>
              setForm((f) => ({ ...f, status: e.target.value }))
            }
          >
            <option value="pendiente">pendiente</option>
            <option value="aprobada">aprobada</option>
            <option value="rechazada">rechazada</option>
          </select>
        </div>
        <div className="col-12">
          <button className="btn btn-dark">Guardar</button>
        </div>
      </form>
    </div>
  );
}



// import { useState } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";

// export default function OrderForm() {
//   const [params] = useSearchParams();
//   const nav = useNavigate();

//   // Si venimos desde una oferta → prellenamos offer_id
//   const offerFromQuery = params.get("offer");

//   const [form, setForm] = useState({
//     offer_id: offerFromQuery || "",
//     quantity_kwh: "",
//     total_price: "",
//     status: "pendiente",
//   });

//   const submit = (e) => {
//     e.preventDefault();
//     console.log("Orden enviada:", form);
//     nav("/orders");
//   };

//   return (
//     <div className="container">
//       <h3 className="mb-3">Nueva orden</h3>
//       <form onSubmit={submit} className="row g-3">
//         <div className="col-md-3">
//           <label className="form-label">ID Oferta</label>
//           <input
//             className="form-control"
//             value={form.offer_id}
//             onChange={(e) =>
//               setForm((f) => ({ ...f, offer_id: e.target.value }))
//             }
//           />
//         </div>
//         <div className="col-md-3">
//           <label className="form-label">Cantidad (kWh)</label>
//           <input
//             type="number"
//             className="form-control"
//             value={form.quantity_kwh}
//             onChange={(e) =>
//               setForm((f) => ({ ...f, quantity_kwh: e.target.value }))
//             }
//           />
//         </div>
//         <div className="col-md-3">
//           <label className="form-label">Total ($)</label>
//           <input
//             type="number"
//             className="form-control"
//             value={form.total_price}
//             onChange={(e) =>
//               setForm((f) => ({ ...f, total_price: e.target.value }))
//             }
//           />
//         </div>
//         <div className="col-md-3">
//           <label className="form-label">Estado</label>
//           <select
//             className="form-select"
//             value={form.status}
//             onChange={(e) =>
//               setForm((f) => ({ ...f, status: e.target.value }))
//             }
//           >
//             <option value="pendiente">pendiente</option>
//             <option value="aprobada">aprobada</option>
//             <option value="rechazada">rechazada</option>
//           </select>
//         </div>
//         <div className="col-12">
//           <button className="btn btn-dark">Guardar</button>
//         </div>
//       </form>
//     </div>
//   );
// }
