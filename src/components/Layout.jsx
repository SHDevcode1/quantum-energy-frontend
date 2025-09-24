import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="container-fluid">
      <div className="row flex-nowrap">
        {/* Sidebar */}
        <aside className="col-auto col-md-3 col-xl-2 px-sm-2 bg-dark text-white min-vh-100">
          <div className="d-flex flex-column p-3">
            <h4 className="mb-4">Quantum Energy</h4>
            <ul className="nav nav-pills flex-column mb-auto gap-2">
              <li><Link className="nav-link text-white" to="/">Dashboard</Link></li>
              <li><Link className="nav-link text-white" to="/offers">Ofertas</Link></li>
              <li><Link className="nav-link text-white" to="/productions">Producción</Link></li>
              <li><Link className="nav-link text-white" to="/orders">Órdenes</Link></li>
              <li><Link className="nav-link text-white" to="/market/simulate">Mercado</Link></li>
              <li><Link className="nav-link text-white" to="/prices">Precios</Link></li>
            </ul>
          </div>
        </aside>

        {/* Contenido */}
        <main className="col py-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
