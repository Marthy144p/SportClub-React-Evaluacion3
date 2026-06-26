import { useState } from "react";
import { getUser, saveSession } from "../../services/authService";

function CoachProfilePage() {

  const currentUser = getUser();

  const [form, setForm] = useState({
    full_name: currentUser?.full_name || currentUser?.name || "",
    email: currentUser?.email || "",
    role: currentUser?.role || "",
  });

  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {

    e.preventDefault();

    const updated = {
      ...currentUser,
      full_name: form.full_name,
      email: form.email,
    };

    saveSession(localStorage.getItem("token"), updated);

    setSuccess("Perfil actualizado correctamente.");
  }

  return (

    <div>

      <div className="text-center mb-4">

        <h1>Mi perfil</h1>

        <p className="text-muted">
          Actualiza tu información personal.
        </p>

      </div>

      <div className="row justify-content-center">

        <div className="col-md-6">

          {success &&
            <div className="alert alert-success">
              {success}
            </div>
          }

          <form
            onSubmit={handleSubmit}
            className="card shadow-sm p-4"
          >

            <div className="mb-3">

              <label>Nombre</label>

              <input
                className="form-control"
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
              />

            </div>

            <div className="mb-3">

              <label>Correo</label>

              <input
                className="form-control"
                name="email"
                value={form.email}
                onChange={handleChange}
              />

            </div>

            <div className="mb-4">

              <label>Rol</label>

              <input
                className="form-control"
                value={form.role}
                disabled
              />

            </div>

            <button className="btn btn-success">
              Guardar cambios
            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default CoachProfilePage;