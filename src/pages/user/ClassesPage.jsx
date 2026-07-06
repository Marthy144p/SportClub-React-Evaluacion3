import { useEffect, useState } from "react";
import { Button, Spinner, Table } from "react-bootstrap";
import Swal from "sweetalert2";

import { getMemberClasses } from "../../services/memberService";
import { createReservation } from "../../services/reservationService";

const days = {
  1: "Lunes",
  2: "Martes",
  3: "Miércoles",
  4: "Jueves",
  5: "Viernes",
  6: "Sábado",
  7: "Domingo",
};

function ClassesPage() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadClasses() {
    try {
      setLoading(true);
      const response = await getMemberClasses();

      const rows = [];

      (response.data || []).forEach((item) => {
        const schedules = item.schedules || item.Schedules || [];

        schedules.forEach((schedule) => {
          rows.push({
            id: schedule.id,
            sport: item.sport?.name || "-",
            room: item.room?.name || "-",
            coach: item.coach?.full_name || item.coach?.email || "-",
            day_of_week: schedule.day_of_week,
            start_time: schedule.start_time,
            end_time: schedule.end_time,
          });
        });
      });

      setClasses(rows);
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadClasses();
  }, []);

  async function handleReserve(classScheduleId) {
    const result = await Swal.fire({
      title: "¿Reservar esta clase?",
      text: "Se creará una reserva para la clase seleccionada.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sí, reservar",
      cancelButtonText: "Cancelar",
    });

    if (!result.isConfirmed) return;

    try {
      await createReservation(classScheduleId);
      Swal.fire("Éxito", "Reserva creada correctamente.", "success");
      loadClasses();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  }

  return (
    <div>
      <div className="p-4 rounded bg-primary text-white mb-4">
        <h1>Clases disponibles</h1>
        <p className="mb-0">Selecciona una clase para reservar.</p>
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
              <th>Acción</th>
            </tr>
          </thead>

          <tbody>
            {classes.map((item) => (
              <tr key={item.id}>
                <td>{item.sport}</td>
                <td>{item.room}</td>
                <td>{item.coach}</td>
                <td>{days[item.day_of_week] || "-"}</td>
                <td>{item.start_time}</td>
                <td>{item.end_time}</td>
                <td>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleReserve(item.id)}
                  >
                    Reservar
                  </Button>
                </td>
              </tr>
            ))}

            {classes.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center">
                  No hay clases con horario disponible.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default ClassesPage;