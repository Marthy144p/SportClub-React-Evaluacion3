import { Link, Outlet, useNavigate } from "react-router-dom";
import { logout } from "../services/authService";

function UserLayout() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/user/dashboard">
            SportClub Usuario
          </Link>

          <div className="d-flex gap-2">
            <Link to="/user/dashboard" className="btn btn-light">
              Dashboard
            </Link>

            <Link to="/user/profile" className="btn btn-outline-light">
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

export default UserLayout;