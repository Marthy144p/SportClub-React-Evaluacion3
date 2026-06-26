import { Link } from "react-router-dom";

function CoachDashboard() {
  return (
    <div>
      <div className="p-4 rounded bg-success text-white mb-4">
        <h1 className="mb-2">Dashboard Coach</h1>
        <p className="mb-0">
          Bienvenido al panel del entrenador de SportClub.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Mis alumnos</h5>
              <p>Consulta los alumnos asignados a tus clases.</p>

              <Link to="/coach/students" className="btn btn-success">
                Ver alumnos
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Mi horario</h5>
              <p>Consulta tu horario semanal de clases.</p>

              <Link to="/coach/schedule" className="btn btn-success">
                Ver horario
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Clases asignadas</h5>
              <p>Revisa las actividades deportivas bajo tu responsabilidad.</p>

              <Link to="/coach/classes" className="btn btn-success">
                Ver clases
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoachDashboard;