import { Link, Outlet, useNavigate } from "react-router-dom";
import { logout } from "../services/authService";

function AdminLayout() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-danger">
        <div className="container">

          <Link
            className="navbar-brand fw-bold"
            to="/admin/dashboard"
          >
            SportClub Admin
          </Link>

          <div className="d-flex gap-2">

            <Link
              to="/admin/dashboard"
              className="btn btn-light"
            >
              Dashboard
            </Link>

            <Link
              to="/admin/profile"
              className="btn btn-outline-light"
            >
              Perfil
            </Link>

            <button
              onClick={handleLogout}
              className="btn btn-dark"
            >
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

export default AdminLayout;