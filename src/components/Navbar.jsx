import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          SportClub
        </Link>

        <div className="ms-auto d-flex gap-2">
          <Link to="/login" className="btn btn-primary">
            Iniciar sesión
          </Link>

          <Link to="/register" className="btn btn-success">
            Registrarse
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;