import { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";

function SportModal({ show, handleClose, handleSave, sportEdit }) {
  const [form, setForm] = useState({
    name: "",
    objective: "",
    duration: "",
    status: true,
  });

  useEffect(() => {
    if (sportEdit) {
      setForm({
        name: sportEdit.name || "",
        objective: sportEdit.objective || "",
        duration: sportEdit.duration || "",
        status: sportEdit.status ?? true,
      });
    } else {
      setForm({
        name: "",
        objective: "",
        duration: "",
        status: true,
      });
    }
  }, [sportEdit, show]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function submitForm(e) {
    e.preventDefault();

    handleSave({
      ...form,
      duration: Number(form.duration),
    });
  }

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Form onSubmit={submitForm}>
        <Modal.Header closeButton>
          <Modal.Title>
            {sportEdit ? "Editar deporte" : "Crear deporte"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ej: Natación"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Objetivo</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="objective"
              value={form.objective}
              onChange={handleChange}
              placeholder="Ej: Mejorar resistencia física"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Duración en minutos</Form.Label>
            <Form.Control
              type="number"
              name="duration"
              value={form.duration}
              onChange={handleChange}
              placeholder="Ej: 60"
            />
          </Form.Group>

          <Form.Check
            type="switch"
            label={form.status ? "Activo" : "Inactivo"}
            name="status"
            checked={form.status}
            onChange={handleChange}
          />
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

export default SportModal;