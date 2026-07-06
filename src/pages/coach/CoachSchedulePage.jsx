import { useEffect, useState } from "react";
import { Spinner, Table } from "react-bootstrap";
import Swal from "sweetalert2";

import { getCoachSchedule } from "../../services/coachService";

const days = {
  1: "Lunes",
  2: "Martes",
  3: "Miércoles",
  4: "Jueves",
  5: "Viernes",
  6: "Sábado",
  7: "Domingo",
};

function CoachSchedulePage() {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadSchedule() {
    try {
      setLoading(true);

      const response = await getCoachSchedule();

      setSchedule(response.data || []);
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSchedule();
  }, []);

  function getSport(item) {
    return (
      item.sport?.name ||
      item.Sport?.name ||
      item.sport_name ||
      "-"
    );
  }

  function getRoom(item) {
    return (
      item.room?.name ||
      item.Room?.name ||
      item.room_name ||
      "-"
    );
  }

  return (
    <div>

      <h2 className="mb-4">Mi horario</h2>

      {loading ? (
        <div className="text-center mt-5">
          <Spinner animation="border" />
        </div>
      ) : (
        <Table bordered hover striped responsive>

          <thead>
            <tr>
              <th>Día</th>
              <th>Deporte</th>
              <th>Sala</th>
              <th>Inicio</th>
              <th>Término</th>
            </tr>
          </thead>

          <tbody>

            {schedule.map((item) => (
              <tr key={item.id}>
                <td>{days[item.day_of_week] || item.day_name}</td>
                <td>{getSport(item)}</td>
                <td>{getRoom(item)}</td>
                <td>{item.start_time}</td>
                <td>{item.end_time}</td>
              </tr>
            ))}

            {schedule.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center">
                  No tienes horarios asignados.
                </td>
              </tr>
            )}

          </tbody>

        </Table>
      )}

    </div>
  );
}

export default CoachSchedulePage;