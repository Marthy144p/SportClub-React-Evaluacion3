import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, saveSession } from "../services/authService";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Correo y contraseña son obligatorios.");
      return;
    }

    try {
      const response = await loginUser(form);

      saveSession(response.data.token, response.data.user);

      const role = response.data.user.role;

      if (role === "admin") {
        navigate("/admin/dashboard");
      } else if (role === "coach") {
        navigate("/coach/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-4">Iniciar sesión</h2>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Correo</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="admin@mail.com"
          />
        </div>

        <div className="mb-4">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="123456"
          />
        </div>

        <button className="btn btn-primary w-100">
          Ingresar
        </button>

        <div className="text-center mt-3">
          ¿No tienes cuenta?{" "}
          <Link to="/register">
            Regístrate
          </Link>
        </div>

        <div className="text-center mt-2">
          <Link to="/">
            Volver al inicio
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Login;