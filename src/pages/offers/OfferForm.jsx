import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { api } from "../../lib/api";

export default function OfferForm() {
  const { id } = useParams();
  const edit = !!id;
  const nav = useNavigate();
  const location = useLocation();

  const state = location.state || {};
  const [form, setForm] = useState({
    total_amount_kwh: state.fromProductionExcess || "",
    price_per_kwh: "",
    offer_status: "activa",
  });
  const [loading, setLoading] = useState(edit);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (edit) {
      api.get(`/offers/${id}`).then(({ data }) => {
        setForm({
          total_amount_kwh: data.total_amount_kwh || "",
          price_per_kwh: data.price_per_kwh || "",
          offer_status: data.offer_status || "activa",
        });
        setLoading(false);
      });
    }
  }, [edit, id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (edit) {
        await api.put(`/offers/${id}`, form);
      } else {
        await api.post("/offers", form);
      }
      setSuccess(true);
      setTimeout(() => {
        nav("/offers");
      }, 1200);
    } catch (err) {
      console.error("Error guardando oferta:", err);
    }
  };

  if (loading) return <p>Cargando…</p>;

  return (
    <div className="container">
      <h3 className="mb-3">{edit ? "Editar" : "Nueva"} oferta</h3>

      {success && (
        <div className="alert alert-success"> Oferta guardada con éxito</div>
      )}

      <form onSubmit={submit} className="row g-3">
        <div className="col-md-4">
          <label className="form-label">Total kWh</label>
          <input
            className="form-control"
            value={form.total_amount_kwh}
            onChange={(e) =>
              setForm((f) => ({ ...f, total_amount_kwh: e.target.value }))
            }
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">$ por kWh</label>
          <input
            className="form-control"
            value={form.price_per_kwh}
            onChange={(e) =>
              setForm((f) => ({ ...f, price_per_kwh: e.target.value }))
            }
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Estado</label>
          <select
            className="form-select"
            value={form.offer_status}
            onChange={(e) =>
              setForm((f) => ({ ...f, offer_status: e.target.value }))
            }
          >
            <option value="activa">activa</option>
            <option value="pausada">pausada</option>
            <option value="cerrada">cerrada</option>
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
// import { useNavigate, useParams, useLocation } from "react-router-dom";

// export default function OfferForm() {
//   const { id } = useParams();
//   const edit = !!id;
//   const nav = useNavigate();
//   const location = useLocation();

//   const state = location.state || {};

//   const [form, setForm] = useState({
//     total_amount_kwh: state.fromProductionExcess || "",
//     price_per_kwh: "",
//     offer_status: "activa",
//   });

//   const submit = (e) => {
//     e.preventDefault();
//     console.log("Formulario enviado:", form);
//     nav("/offers");
//   };

//   return (
//     <div className="container">
//       <h3 className="mb-3">{edit ? "Editar" : "Nueva"} oferta</h3>
//       <form onSubmit={submit} className="row g-3">
//         <div className="col-md-4">
//           <label className="form-label">Total kWh</label>
//           <input
//             className="form-control"
//             value={form.total_amount_kwh}
//             onChange={(e) =>
//               setForm((f) => ({ ...f, total_amount_kwh: e.target.value }))
//             }
//           />
//         </div>
//         <div className="col-md-4">
//           <label className="form-label">$ por kWh</label>
//           <input
//             className="form-control"
//             value={form.price_per_kwh}
//             onChange={(e) =>
//               setForm((f) => ({ ...f, price_per_kwh: e.target.value }))
//             }
//           />
//         </div>
//         <div className="col-md-4">
//           <label className="form-label">Estado</label>
//           <select
//             className="form-select"
//             value={form.offer_status}
//             onChange={(e) =>
//               setForm((f) => ({ ...f, offer_status: e.target.value }))
//             }
//           >
//             <option value="activa">activa</option>
//             <option value="pausada">pausada</option>
//             <option value="cerrada">cerrada</option>
//           </select>
//         </div>
//         <div className="col-12">
//           <button className="btn btn-dark">Guardar</button>
//         </div>
//       </form>
//     </div>
//   );
// }
