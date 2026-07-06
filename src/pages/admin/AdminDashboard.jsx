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
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Usuarios</h5>
              <p>Administración completa de usuarios.</p>

              <Link to="/admin/users" className="btn btn-danger">
                Ver usuarios
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Deportes</h5>
              <p>Administración de deportes.</p>

              <Link to="/admin/sports" className="btn btn-danger">
                Ver deportes
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Salas</h5>
              <p>Administración de salas deportivas.</p>

              <Link to="/admin/rooms" className="btn btn-danger">
                Ver salas
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Asignaciones</h5>
              <p>Relaciona deporte, sala y entrenador.</p>

              <Link to="/admin/sport-rooms" className="btn btn-danger">
                Ver asignaciones
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Horarios</h5>
              <p>Administra días y horarios de clases.</p>

              <Link to="/admin/class-schedules" className="btn btn-danger">
                Ver horarios
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;