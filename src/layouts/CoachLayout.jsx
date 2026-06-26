import { Link, Outlet, useNavigate } from "react-router-dom";
import { logout } from "../services/authService";

function CoachLayout() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-success">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/coach/dashboard">
            SportClub Coach
          </Link>

          <div className="d-flex gap-2">
            <Link to="/coach/dashboard" className="btn btn-light">
              Dashboard
            </Link>

            <Link to="/coach/profile" className="btn btn-outline-light">
              Perfil
            </Link>

            <button onClick={handleLogout} className="btn btn-dark">
              Cerrar sesión
            </button>
          </div>
        </div>
      </nav>

      <main className="container mt-4">
        <Outlet />
      </main>
    </>
  );
}

export default CoachLayout;