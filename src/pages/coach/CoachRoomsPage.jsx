import { useEffect, useState } from "react";
import { Spinner, Table } from "react-bootstrap";
import Swal from "sweetalert2";

import { getCoachRooms } from "../../services/coachService";

function CoachRoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadRooms() {
    try {
      setLoading(true);

      const response = await getCoachRooms();

      setRooms(response.data || response || []);
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRooms();
  }, []);

  return (
    <div>
      <h2 className="mb-4">Mis salas</h2>

      {loading ? (
        <div className="text-center mt-5">
          <Spinner animation="border" />
        </div>
      ) : (
        <Table striped bordered hover responsive>

          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Capacidad</th>
              <th>Ubicación</th>
              <th>Estado</th>
            </tr>
          </thead>

          <tbody>

            {rooms.map((room) => (
              <tr key={room.id}>
                <td>{room.name}</td>
                <td>{room.description}</td>
                <td>{room.capacity}</td>
                <td>{room.location}</td>
                <td>{room.status ? "Activa" : "Inactiva"}</td>
              </tr>
            ))}

            {rooms.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center">
                  No tienes salas asignadas.
                </td>
              </tr>
            )}

          </tbody>

        </Table>
      )}
    </div>
  );
}

export default CoachRoomsPage;