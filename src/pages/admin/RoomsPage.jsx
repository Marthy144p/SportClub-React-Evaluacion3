import { useEffect, useState } from "react";
import { Button, Form, Spinner, Table } from "react-bootstrap";
import Swal from "sweetalert2";

import RoomModal from "../../components/RoomModal";
import {
  getRooms,
  createRoom,
  updateRoom,
  deleteRoom,
} from "../../services/roomService";

function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [roomEdit, setRoomEdit] = useState(null);

  async function loadRooms() {
    try {
      setLoading(true);
      const response = await getRooms();
      setRooms(response.data || []);
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRooms();
  }, []);

  function openCreateModal() {
    setRoomEdit(null);
    setShowModal(true);
  }

  function openEditModal(room) {
    setRoomEdit(room);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setRoomEdit(null);
  }

  async function handleSave(form) {
    if (!form.name || !form.description || !form.capacity || !form.location) {
      Swal.fire(
        "Advertencia",
        "Nombre, descripción, capacidad y ubicación son obligatorios.",
        "warning"
      );
      return;
    }

    if (form.capacity <= 0) {
      Swal.fire("Advertencia", "La capacidad debe ser mayor a 0.", "warning");
      return;
    }

    try {
      if (roomEdit) {
        await updateRoom(roomEdit.id, form);
        Swal.fire("Éxito", "Sala actualizada correctamente.", "success");
      } else {
        await createRoom(form);
        Swal.fire("Éxito", "Sala creada correctamente.", "success");
      }

      closeModal();
      loadRooms();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  }

  async function handleDelete(id) {
    const result = await Swal.fire({
      title: "¿Está seguro de eliminar esta sala?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteRoom(id);
      Swal.fire("Éxito", "Sala eliminada correctamente.", "success");
      loadRooms();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Gestión de Salas</h2>

        <div className="d-flex gap-2">
          <Button variant="secondary" onClick={loadRooms}>
            Refrescar
          </Button>

          <Button variant="primary" onClick={openCreateModal}>
            Nueva sala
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
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Capacidad</th>
              <th>Ubicación</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {rooms.map((room) => (
              <tr key={room.id}>
                <td>{room.name}</td>
                <td>{room.description}</td>
                <td>{room.capacity}</td>
                <td>{room.location}</td>
                <td>
                  <Form.Check
                    type="switch"
                    checked={room.status}
                    label={room.status ? "Activa" : "Inactiva"}
                    disabled
                  />
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      variant="warning"
                      size="sm"
                      onClick={() => openEditModal(room)}
                    >
                      Editar
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(room.id)}
                    >
                      Eliminar
                    </Button>
                  </div>
                </td>
              </tr>
            ))}

            {rooms.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center">
                  No hay salas registradas.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}

      <RoomModal
        show={showModal}
        handleClose={closeModal}
        handleSave={handleSave}
        roomEdit={roomEdit}
      />
    </div>
  );
}

export default RoomsPage;