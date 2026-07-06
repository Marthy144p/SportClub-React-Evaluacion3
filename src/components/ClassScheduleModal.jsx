import { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";

const days = [
  { value: 1, label: "Lunes" },
  { value: 2, label: "Martes" },
  { value: 3, label: "Miércoles" },
  { value: 4, label: "Jueves" },
  { value: 5, label: "Viernes" },
  { value: 6, label: "Sábado" },
  { value: 7, label: "Domingo" },
];

function ClassScheduleModal({
  show,
  handleClose,
  handleSave,
  scheduleEdit,
  sportRooms,
}) {
  const [form, setForm] = useState({
    sport_room_id: "",
    day_of_week: "",
    start_time: "",
    end_time: "",
    status: true,
  });

  useEffect(() => {
    if (scheduleEdit) {
      setForm({
        sport_room_id: scheduleEdit.sport_room_id || "",
        day_of_week: scheduleEdit.day_of_week || "",
        start_time: scheduleEdit.start_time || "",
        end_time: scheduleEdit.end_time || "",
        status: scheduleEdit.status ?? true,
      });
    } else {
      setForm({
        sport_room_id: "",
        day_of_week: "",
        start_time: "",
        end_time: "",
        status: true,
      });
    }
  }, [scheduleEdit, show]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function getAssignmentLabel(item) {
    const sport =
      item.sport?.name ||
      item.Sport?.name ||
      item.sport_name ||
      `Deporte ${item.sport_id}`;

    const room =
      item.room?.name ||
      item.Room?.name ||
      item.room_name ||
      `Sala ${item.room_id}`;

    const coach =
      item.coach?.full_name ||
      item.Coach?.full_name ||
      item.User?.full_name ||
      item.coach_name ||
      `Coach ${item.coach_id}`;

    return `${sport} - ${room} - ${coach}`;
  }

  function submitForm(e) {
    e.preventDefault();

    handleSave({
      sport_room_id: Number(form.sport_room_id),
      day_of_week: Number(form.day_of_week),
      start_time: form.start_time,
      end_time: form.end_time,
      status: form.status,
    });
  }

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Form onSubmit={submitForm}>
        <Modal.Header closeButton>
          <Modal.Title>
            {scheduleEdit ? "Editar horario" : "Nuevo horario"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Asignación</Form.Label>
            <Form.Select
              name="sport_room_id"
              value={form.sport_room_id}
              onChange={handleChange}
            >
              <option value="">Seleccione una asignación</option>

              {sportRooms.map((item) => (
                <option key={item.id} value={item.id}>
                  {getAssignmentLabel(item)}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Día</Form.Label>
            <Form.Select
              name="day_of_week"
              value={form.day_of_week}
              onChange={handleChange}
            >
              <option value="">Seleccione un día</option>

              {days.map((day) => (
                <option key={day.value} value={day.value}>
                  {day.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Hora inicio</Form.Label>
            <Form.Control
              type="time"
              name="start_time"
              value={form.start_time}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Hora término</Form.Label>
            <Form.Control
              type="time"
              name="end_time"
              value={form.end_time}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Check
            type="switch"
            name="status"
            checked={form.status}
            onChange={handleChange}
            label={form.status ? "Activo" : "Inactivo"}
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

export default ClassScheduleModal;