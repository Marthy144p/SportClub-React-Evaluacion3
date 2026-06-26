import { Link } from "react-router-dom";

function UserDashboard() {
  return (
    <div>
      <div className="p-4 rounded bg-primary text-white mb-4">
        <h1 className="mb-2">Dashboard Usuario</h1>
        <p className="mb-0">
          Bienvenido al panel de usuario de SportClub.
        </p>
      </div>

      <div className="row g-4 justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Mis reservas</h5>
              <p className="card-text">
                Revisa tus clases reservadas y próximas actividades.
              </p>

              <Link to="/user/reservations" className="btn btn-primary">
                Ver reservas
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-5">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Clases disponibles</h5>
              <p className="card-text">
                Consulta las clases deportivas disponibles para inscribirte.
              </p>

              <Link to="/user/classes" className="btn btn-primary">
                Ver clases
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;