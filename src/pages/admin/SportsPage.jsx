import { useEffect, useState } from "react";
import { Button, Form, Spinner, Table } from "react-bootstrap";
import Swal from "sweetalert2";

import SportModal from "../../components/SportModal";
import {
  getSports,
  createSport,
  updateSport,
  deleteSport,
  changeSportStatus,
} from "../../services/sportService";

function SportsPage() {
  const [sports, setSports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [sportEdit, setSportEdit] = useState(null);

  async function loadSports() {
    try {
      setLoading(true);
      const response = await getSports();
      setSports(response.data);
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSports();
  }, []);

  function formatDate(date) {
    return new Date(date).toLocaleDateString("es-CL", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  function openCreateModal() {
    setSportEdit(null);
    setShowModal(true);
  }

  function openEditModal(sport) {
    setSportEdit(sport);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setSportEdit(null);
  }

  async function handleSave(form) {
    if (!form.name || !form.objective || !form.duration) {
      Swal.fire("Advertencia", "Todos los campos son obligatorios.", "warning");
      return;
    }

    if (form.duration <= 0) {
      Swal.fire("Advertencia", "La duración debe ser mayor a 0.", "warning");
      return;
    }

    try {
      if (sportEdit) {
        await updateSport(sportEdit.id, form);
        Swal.fire("Éxito", "Deporte actualizado correctamente.", "success");
      } else {
        await createSport(form);
        Swal.fire("Éxito", "Deporte creado correctamente.", "success");
      }

      closeModal();
      loadSports();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  }

  async function handleDelete(id) {
    const result = await Swal.fire({
      title: "¿Está seguro de eliminar este deporte?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteSport(id);
      Swal.fire("Éxito", "Deporte eliminado correctamente.", "success");
      loadSports();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  }

  async function handleStatusChange(sport) {
    const newStatus = !sport.status;

    setSports(
      sports.map((item) =>
        item.id === sport.id ? { ...item, status: newStatus } : item
      )
    );

    try {
      await changeSportStatus(sport.id, newStatus);
      Swal.fire("Éxito", "Estado actualizado correctamente.", "success");
      loadSports();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
      loadSports();
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Gestión de Deportes</h2>

        <div className="d-flex gap-2">
          <Button variant="secondary" onClick={loadSports}>
            Refrescar
          </Button>

          <Button variant="primary" onClick={openCreateModal}>
            Nuevo deporte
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
              <th>Objetivo</th>
              <th>Duración</th>
              <th>Estado</th>
              <th>Fecha de creación</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {sports.map((sport) => (
              <tr key={sport.id}>
                <td>{sport.name}</td>
                <td>{sport.objective}</td>
                <td>{sport.duration} minutos</td>
                <td>
                  <Form.Check
                    type="switch"
                    checked={sport.status}
                    label={sport.status ? "Activo" : "Inactivo"}
                    onChange={() => handleStatusChange(sport)}
                  />
                </td>
                <td>{formatDate(sport.created_at)}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      variant="warning"
                      size="sm"
                      onClick={() => openEditModal(sport)}
                    >
                      Editar
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(sport.id)}
                    >
                      Eliminar
                    </Button>
                  </div>
                </td>
              </tr>
            ))}

            {sports.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center">
                  No hay deportes registrados.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}

      <SportModal
        show={showModal}
        handleClose={closeModal}
        handleSave={handleSave}
        sportEdit={sportEdit}
      />
    </div>
  );
}

export default SportsPage;