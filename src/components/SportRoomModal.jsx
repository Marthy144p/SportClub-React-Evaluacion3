import { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";

function SportRoomModal({
  show,
  handleClose,
  handleSave,
  sportRoomEdit,
  sports,
  rooms,
  coaches,
}) {
  const [form, setForm] = useState({
    sport_id: "",
    room_id: "",
    coach_id: "",
  });

  useEffect(() => {
    if (sportRoomEdit) {
      setForm({
        sport_id: sportRoomEdit.sport_id || "",
        room_id: sportRoomEdit.room_id || "",
        coach_id: sportRoomEdit.coach_id || "",
      });
    } else {
      setForm({
        sport_id: "",
        room_id: "",
        coach_id: "",
      });
    }
  }, [sportRoomEdit, show]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function submitForm(e) {
    e.preventDefault();

    handleSave({
      sport_id: Number(form.sport_id),
      room_id: Number(form.room_id),
      coach_id: Number(form.coach_id),
    });
  }

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Form onSubmit={submitForm}>
        <Modal.Header closeButton>
          <Modal.Title>
            {sportRoomEdit ? "Editar asignación" : "Nueva asignación"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Deporte</Form.Label>
            <Form.Select
              name="sport_id"
              value={form.sport_id}
              onChange={handleChange}
            >
              <option value="">Seleccione deporte</option>

              {sports.map((sport) => (
                <option key={sport.id} value={sport.id}>
                  {sport.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Sala</Form.Label>
            <Form.Select
              name="room_id"
              value={form.room_id}
              onChange={handleChange}
            >
              <option value="">Seleccione sala</option>

              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Coach</Form.Label>
            <Form.Select
              name="coach_id"
              value={form.coach_id}
              onChange={handleChange}
            >
              <option value="">Seleccione coach</option>

              {coaches.map((coach) => (
                <option key={coach.id} value={coach.id}>
                  {coach.full_name} - {coach.email}
                </option>
              ))}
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

export default SportRoomModal;