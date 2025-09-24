import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../lib/api";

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



// import { useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";

// export default function ProductionForm() {
//   const { id } = useParams();
//   const edit = !!id;
//   const nav = useNavigate();

//   const [form, setForm] = useState({
//     produced_kwh: "",
//     consumed_kwh: "",
//     date: "",
//   });

//   const submit = (e) => {
//     e.preventDefault();
//     console.log("Formulario producción enviado:", form);
//     nav("/productions");
//   };

//   return (
//     <div className="container">
//       <h3 className="mb-3">{edit ? "Editar" : "Nuevo"} registro</h3>
//       <form onSubmit={submit} className="row g-3">
//         <div className="col-md-4">
//           <label className="form-label">Producido (kWh)</label>
//           <input
//             type="number"
//             className="form-control"
//             value={form.produced_kwh}
//             onChange={(e) =>
//               setForm((f) => ({ ...f, produced_kwh: e.target.value }))
//             }
//           />
//         </div>
//         <div className="col-md-4">
//           <label className="form-label">Consumido (kWh)</label>
//           <input
//             type="number"
//             className="form-control"
//             value={form.consumed_kwh}
//             onChange={(e) =>
//               setForm((f) => ({ ...f, consumed_kwh: e.target.value }))
//             }
//           />
//         </div>
//         <div className="col-md-4">
//           <label className="form-label">Fecha</label>
//           <input
//             type="date"
//             className="form-control"
//             value={form.date}
//             onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
//           />
//         </div>
//         <div className="col-12">
//           <button className="btn btn-dark">Guardar</button>
//         </div>
//       </form>
//     </div>
//   );
// }
