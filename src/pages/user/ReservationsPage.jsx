import { useEffect, useState } from "react";
import { Button, Spinner, Table } from "react-bootstrap";
import Swal from "sweetalert2";

import {
  getMyReservations,
  cancelReservation,
} from "../../services/reservationService";

const days = {
  1: "Lunes",
  2: "Martes",
  3: "Miércoles",
  4: "Jueves",
  5: "Viernes",
  6: "Sábado",
  7: "Domingo",
};

function ReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadReservations() {
    try {
      setLoading(true);
      const response = await getMyReservations();
      setReservations(response.data || []);
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReservations();
  }, []);

  function translateStatus(status) {
    if (status === "active") return "Activa";
    if (status === "cancelled") return "Cancelada";
    return status || "Activa";
  }

  function isCancelled(status) {
    return status === "cancelled" || status === "cancelada";
  }

  function getClassInfo(item) {
    return item.classSchedule || item.ClassSchedule || item.schedule || item;
  }

  function getSport(item) {
    const data = getClassInfo(item);
    return (
      data.sport?.name ||
      data.Sport?.name ||
      data.sport_name ||
      data.sportRoom?.sport?.name ||
      data.SportRoom?.Sport?.name ||
      "-"
    );
  }

  function getRoom(item) {
    const data = getClassInfo(item);
    return (
      data.room?.name ||
      data.Room?.name ||
      data.room_name ||
      data.sportRoom?.room?.name ||
      data.SportRoom?.Room?.name ||
      "-"
    );
  }

  function getCoach(item) {
    const data = getClassInfo(item);
    return (
      data.coach?.full_name ||
      data.Coach?.full_name ||
      data.User?.full_name ||
      data.sportRoom?.coach?.full_name ||
      data.SportRoom?.Coach?.full_name ||
      "-"
    );
  }

  function getDay(item) {
    const data = getClassInfo(item);
    return days[data.day_of_week] || data.day_name || "-";
  }

  function getStart(item) {
    const data = getClassInfo(item);
    return data.start_time || "-";
  }

  function getEnd(item) {
    const data = getClassInfo(item);
    return data.end_time || "-";
  }

  async function handleCancel(id) {
    const result = await Swal.fire({
      title: "¿Cancelar reserva?",
      text: "La reserva quedará cancelada.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, cancelar",
      cancelButtonText: "Volver",
    });

    if (!result.isConfirmed) return;

    try {
      await cancelReservation(id);
      Swal.fire("Éxito", "Reserva cancelada correctamente.", "success");
      loadReservations();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  }

  return (
    <div>
      <div className="p-4 rounded bg-primary text-white mb-4">
        <h1>Mis reservas</h1>
        <p className="mb-0">Consulta y administra tus reservas.</p>
      </div>

      {loading ? (
        <div className="text-center mt-5">
          <Spinner animation="border" />
        </div>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Deporte</th>
              <th>Sala</th>
              <th>Coach</th>
              <th>Día</th>
              <th>Inicio</th>
              <th>Término</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>

          <tbody>
            {reservations.map((item) => (
              <tr key={item.id}>
                <td>{getSport(item)}</td>
                <td>{getRoom(item)}</td>
                <td>{getCoach(item)}</td>
                <td>{getDay(item)}</td>
                <td>{getStart(item)}</td>
                <td>{getEnd(item)}</td>
                <td>{translateStatus(item.status)}</td>
                <td>
                  {!isCancelled(item.status) ? (
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleCancel(item.id)}
                    >
                      Cancelar
                    </Button>
                  ) : (
                    <span className="text-muted">Cancelada</span>
                  )}
                </td>
              </tr>
            ))}

            {reservations.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center">
                  No tienes reservas registradas.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default ReservationsPage;