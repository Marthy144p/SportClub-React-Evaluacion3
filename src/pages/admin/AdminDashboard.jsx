import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div>
      <div className="p-4 rounded bg-danger text-white mb-4">
        <h1 className="mb-2">Dashboard Administrador</h1>

        <p className="mb-0">
          Panel principal para administrar SportClub.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Gestión de usuarios</h5>

              <p className="card-text">
                Administra usuarios registrados y sus roles.
              </p>

              <Link to="/admin/users" className="btn btn-danger">
                Ver usuarios
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Gestión de deportes</h5>

              <p className="card-text">
                Crea, edita, elimina y cambia el estado de los deportes del club.
              </p>

              <Link to="/admin/sports" className="btn btn-danger">
                Ver deportes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;