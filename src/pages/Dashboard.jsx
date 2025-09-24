export default function Dashboard() {
  
  const stats = {
    productions: 3,
    offers: 3,
    orders: 2,
    prices: 3,
  };

  return (
    <div className="container">
      <h2 className="mb-4">Bienvenido a Quantum Energy ⚡</h2>
      <p className="text-muted">
        Plataforma de simulación para gestión de energía distribuida.
      </p>

      <div className="row">
        <div className="col-md-3">
          <div className="card text-bg-dark mb-3">
            <div className="card-body">
              <h5 className="card-title">Producción</h5>
              <p className="card-text fs-4">{stats.productions}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-bg-secondary mb-3">
            <div className="card-body">
              <h5 className="card-title">Ofertas</h5>
              <p className="card-text fs-4">{stats.offers}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-bg-info mb-3">
            <div className="card-body">
              <h5 className="card-title">Órdenes</h5>
              <p className="card-text fs-4">{stats.orders}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-bg-success mb-3">
            <div className="card-body">
              <h5 className="card-title">Precios</h5>
              <p className="card-text fs-4">{stats.prices}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="alert alert-primary mt-4">
        Demo: Los datos que ves son de prueba (mock). En la versión final se
        conectarán al backend en tiempo real.
      </div>
    </div>
  );
}
