import { useEffect, useState } from "react";
import { Spinner, Table } from "react-bootstrap";
import Swal from "sweetalert2";

import { getCoachClasses } from "../../services/coachService";

function CoachClassesPage() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadClasses() {
    try {
      setLoading(true);

      const response = await getCoachClasses();

      setClasses(response.data || []);
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadClasses();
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
      <h2 className="mb-4">Mis clases</h2>

      {loading ? (
        <div className="text-center mt-5">
          <Spinner animation="border" />
        </div>
      ) : (
        <Table bordered hover responsive striped>
          <thead>
            <tr>
              <th>Deporte</th>
              <th>Sala</th>
              <th>Día</th>
              <th>Inicio</th>
              <th>Término</th>
            </tr>
          </thead>

          <tbody>
            {classes.map((item) => (
              <tr key={item.id}>
                <td>{getSport(item)}</td>
                <td>{getRoom(item)}</td>
                <td>{item.day_name || item.day_of_week}</td>
                <td>{item.start_time}</td>
                <td>{item.end_time}</td>
              </tr>
            ))}

            {classes.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center">
                  No tienes clases asignadas.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default CoachClassesPage;