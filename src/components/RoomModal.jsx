import { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";

function RoomModal({ show, handleClose, handleSave, roomEdit }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    capacity: "",
    location: "",
    observation: "",
    image_url: "",
    status: true,
  });

  useEffect(() => {
    if (roomEdit) {
      setForm({
        name: roomEdit.name || "",
        description: roomEdit.description || "",
        capacity: roomEdit.capacity || "",
        location: roomEdit.location || "",
        observation: roomEdit.observation || "",
        image_url: roomEdit.image_url || "",
        status: roomEdit.status ?? true,
      });
    } else {
      setForm({
        name: "",
        description: "",
        capacity: "",
        location: "",
        observation: "",
        image_url: "",
        status: true,
      });
    }
  }, [roomEdit, show]);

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
      capacity: Number(form.capacity),
    });
  }

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Form onSubmit={submitForm}>
        <Modal.Header closeButton>
          <Modal.Title>
            {roomEdit ? "Editar sala" : "Crear sala"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ej: Sala Principal"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Descripción</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Descripción de la sala"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Capacidad</Form.Label>
            <Form.Control
              type="number"
              name="capacity"
              value={form.capacity}
              onChange={handleChange}
              placeholder="Ej: 25"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Ubicación</Form.Label>
            <Form.Control
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Ej: Primer piso"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Observación</Form.Label>
            <Form.Control
              name="observation"
              value={form.observation}
              onChange={handleChange}
              placeholder="Opcional"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>URL de imagen</Form.Label>
            <Form.Control
              name="image_url"
              value={form.image_url}
              onChange={handleChange}
              placeholder="Opcional"
            />
          </Form.Group>

          <Form.Check
            type="switch"
            label={form.status ? "Activa" : "Inactiva"}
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

export default RoomModal;