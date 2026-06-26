import { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";

function UserModal({ show, handleClose, handleSave, userEdit }) {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "user",
  });

  useEffect(() => {
    if (userEdit) {
      setForm({
        full_name: userEdit.full_name || userEdit.name || "",
        email: userEdit.email || "",
        password: "",
        role: userEdit.role || "user",
      });
    } else {
      setForm({
        full_name: "",
        email: "",
        password: "",
        role: "user",
      });
    }
  }, [userEdit, show]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function submitForm(e) {
    e.preventDefault();

    const payload = {
      full_name: form.full_name,
      email: form.email,
      role: form.role,
    };

    if (form.password) {
      payload.password = form.password;
    }

    handleSave(payload);
  }

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Form onSubmit={submitForm}>
        <Modal.Header closeButton>
          <Modal.Title>
            {userEdit ? "Editar usuario" : "Crear usuario"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Nombre completo</Form.Label>
            <Form.Control
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="Ej: Martin Aguilera"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Correo</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              Contraseña {userEdit && "(dejar vacío si no cambia)"}
            </Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Mínimo 8 caracteres"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Rol</Form.Label>
            <Form.Select
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="user">Usuario</option>
              <option value="coach">Coach</option>
              <option value="admin">Administrador</option>
            </Form.Select>
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancelar
          </Button>

          <Button variant="primary" type="submit">
            Guardar
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default UserModal;