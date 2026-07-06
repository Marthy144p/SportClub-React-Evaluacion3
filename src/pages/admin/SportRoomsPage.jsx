import { useEffect, useState } from "react";
import { Button, Spinner, Table } from "react-bootstrap";
import Swal from "sweetalert2";

import SportRoomModal from "../../components/SportRoomModal";

import {
  getSportRooms,
  createSportRoom,
  updateSportRoom,
  deleteSportRoom,
} from "../../services/sportRoomService";

import { getSports } from "../../services/sportService";
import { getRooms } from "../../services/roomService";
import { getUsers } from "../../services/userService";

function SportRoomsPage() {
  const [sportRooms, setSportRooms] = useState([]);
  const [sports, setSports] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [coaches, setCoaches] = useState([]);

  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [sportRoomEdit, setSportRoomEdit] = useState(null);

  async function loadData() {
    try {
      setLoading(true);

      const [sportRoomsRes, sportsRes, roomsRes, usersRes] =
        await Promise.all([
          getSportRooms(),
          getSports(),
          getRooms(),
          getUsers(),
        ]);

      setSportRooms(sportRoomsRes.data || []);
      setSports(sportsRes.data || []);
      setRooms(roomsRes.data || []);

      const coachList = (usersRes.data || []).filter(
        (user) => user.role === "coach"
      );

      setCoaches(coachList);
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function getSportName(item) {
    return item.sport?.name || item.Sport?.name || item.sport_id;
  }

  function getRoomName(item) {
    return item.room?.name || item.Room?.name || item.room_id;
  }

  function getCoachName(item) {
    return (
      item.coach?.full_name ||
      item.Coach?.full_name ||
      item.user?.full_name ||
      item.User?.full_name ||
      item.coach_id
    );
  }

  function openCreateModal() {
    setSportRoomEdit(null);
    setShowModal(true);
  }

  function openEditModal(item) {
    setSportRoomEdit(item);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setSportRoomEdit(null);
  }

  async function handleSave(form) {
    if (!form.sport_id || !form.room_id || !form.coach_id) {
      Swal.fire(
        "Advertencia",
        "Debe seleccionar deporte, sala y coach.",
        "warning"
      );
      return;
    }

    try {
      if (sportRoomEdit) {
        await updateSportRoom(sportRoomEdit.id, form);
        Swal.fire("Éxito", "Asignación actualizada correctamente.", "success");
      } else {
        await createSportRoom(form);
        Swal.fire("Éxito", "Asignación creada correctamente.", "success");
      }

      closeModal();
      loadData();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  }

  async function handleDelete(id) {
    const result = await Swal.fire({
      title: "¿Eliminar asignación?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteSportRoom(id);
      Swal.fire("Éxito", "Asignación eliminada correctamente.", "success");
      loadData();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Gestión de Asignaciones</h2>

        <div className="d-flex gap-2">
          <Button variant="secondary" onClick={loadData}>
            Refrescar
          </Button>

          <Button variant="primary" onClick={openCreateModal}>
            Nueva asignación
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
              <th>Deporte</th>
              <th>Sala</th>
              <th>Coach</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {sportRooms.map((item) => (
              <tr key={item.id}>
                <td>{getSportName(item)}</td>
                <td>{getRoomName(item)}</td>
                <td>{getCoachName(item)}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      variant="warning"
                      size="sm"
                      onClick={() => openEditModal(item)}
                    >
                      Editar
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(item.id)}
                    >
                      Eliminar
                    </Button>
                  </div>
                </td>
              </tr>
            ))}

            {sportRooms.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center">
                  No hay asignaciones registradas.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}

      <SportRoomModal
        show={showModal}
        handleClose={closeModal}
        handleSave={handleSave}
        sportRoomEdit={sportRoomEdit}
        sports={sports}
        rooms={rooms}
        coaches={coaches}
      />
    </div>
  );
}

export default SportRoomsPage;