import { useEffect, useState } from "react";
import { Button, Spinner, Table } from "react-bootstrap";
import Swal from "sweetalert2";

import ClassScheduleModal from "../../components/ClassScheduleModal";

import {
  getClassSchedules,
  createClassSchedule,
  updateClassSchedule,
  deleteClassSchedule,
} from "../../services/classScheduleService";

import { getSportRooms } from "../../services/sportRoomService";

const days = {
  1: "Lunes",
  2: "Martes",
  3: "Miércoles",
  4: "Jueves",
  5: "Viernes",
  6: "Sábado",
  7: "Domingo",
};

function ClassSchedulesPage() {
  const [schedules, setSchedules] = useState([]);
  const [sportRooms, setSportRooms] = useState([]);

  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [scheduleEdit, setScheduleEdit] = useState(null);

  async function loadData() {
    try {
      setLoading(true);

      const [schedulesRes, sportRoomsRes] = await Promise.all([
        getClassSchedules(),
        getSportRooms(),
      ]);

      setSchedules(schedulesRes.data || []);
      setSportRooms(sportRoomsRes.data || []);
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function getAssignmentLabel(item) {
    const assignment =
      item.sport_room ||
      item.SportRoom ||
      item.assignment ||
      item;

    const sport =
      assignment.sport?.name ||
      assignment.Sport?.name ||
      assignment.sport_name ||
      `Deporte ${assignment.sport_id || item.sport_room_id}`;

    const room =
      assignment.room?.name ||
      assignment.Room?.name ||
      assignment.room_name ||
      `Sala ${assignment.room_id || ""}`;

    const coach =
      assignment.coach?.full_name ||
      assignment.Coach?.full_name ||
      assignment.User?.full_name ||
      assignment.coach_name ||
      `Coach ${assignment.coach_id || ""}`;

    return `${sport} - ${room} - ${coach}`;
  }

  function openCreateModal() {
    setScheduleEdit(null);
    setShowModal(true);
  }

  function openEditModal(schedule) {
    setScheduleEdit(schedule);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setScheduleEdit(null);
  }

  async function handleSave(form) {
    if (
      !form.sport_room_id ||
      !form.day_of_week ||
      !form.start_time ||
      !form.end_time
    ) {
      Swal.fire("Advertencia", "Todos los campos son obligatorios.", "warning");
      return;
    }

    if (form.start_time >= form.end_time) {
      Swal.fire(
        "Advertencia",
        "La hora de inicio debe ser menor que la hora de término.",
        "warning"
      );
      return;
    }

    try {
      if (scheduleEdit) {
        await updateClassSchedule(scheduleEdit.id, form);
        Swal.fire("Éxito", "Horario actualizado correctamente.", "success");
      } else {
        await createClassSchedule(form);
        Swal.fire("Éxito", "Horario creado correctamente.", "success");
      }

      closeModal();
      loadData();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  }

  async function handleDelete(id) {
    const result = await Swal.fire({
      title: "¿Eliminar horario?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteClassSchedule(id);
      Swal.fire("Éxito", "Horario eliminado correctamente.", "success");
      loadData();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Gestión de Horarios</h2>

        <div className="d-flex gap-2">
          <Button variant="secondary" onClick={loadData}>
            Refrescar
          </Button>

          <Button variant="primary" onClick={openCreateModal}>
            Nuevo horario
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="text-center mt-5">
          <Spinner animation="border" />
        </div>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Asignación</th>
              <th>Día</th>
              <th>Inicio</th>
              <th>Término</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {schedules.map((schedule) => (
              <tr key={schedule.id}>
                <td>{getAssignmentLabel(schedule)}</td>
                <td>{days[schedule.day_of_week] || schedule.day_of_week}</td>
                <td>{schedule.start_time}</td>
                <td>{schedule.end_time}</td>
                <td>{schedule.status ? "Activo" : "Inactivo"}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      variant="warning"
                      size="sm"
                      onClick={() => openEditModal(schedule)}
                    >
                      Editar
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(schedule.id)}
                    >
                      Eliminar
                    </Button>
                  </div>
                </td>
              </tr>
            ))}

            {schedules.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center">
                  No hay horarios registrados.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}

      <ClassScheduleModal
        show={showModal}
        handleClose={closeModal}
        handleSave={handleSave}
        scheduleEdit={scheduleEdit}
        sportRooms={sportRooms}
      />
    </div>
  );
}

export default ClassSchedulesPage;