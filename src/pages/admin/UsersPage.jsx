import { useEffect, useState } from "react";
import { Button, Spinner, Table } from "react-bootstrap";
import Swal from "sweetalert2";

import UserModal from "../../components/UserModal";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../../services/userService";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [userEdit, setUserEdit] = useState(null);

  async function loadUsers() {
    try {
      setLoading(true);
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  function openCreateModal() {
    setUserEdit(null);
    setShowModal(true);
  }

  function openEditModal(user) {
    setUserEdit(user);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setUserEdit(null);
  }

  async function handleSave(form) {
    if (!form.full_name || !form.email || !form.role) {
      Swal.fire("Advertencia", "Nombre, correo y rol son obligatorios.", "warning");
      return;
    }

    if (!userEdit && !form.password) {
      Swal.fire("Advertencia", "La contraseña es obligatoria.", "warning");
      return;
    }

    if (form.password && form.password.length < 8) {
      Swal.fire("Advertencia", "La contraseña debe tener mínimo 8 caracteres.", "warning");
      return;
    }

    try {
      if (userEdit) {
        await updateUser(userEdit.id, form);
        Swal.fire("Éxito", "Usuario actualizado correctamente.", "success");
      } else {
        await createUser(form);
        Swal.fire("Éxito", "Usuario creado correctamente.", "success");
      }

      closeModal();
      loadUsers();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  }

  async function handleDelete(id) {
    const result = await Swal.fire({
      title: "¿Está seguro de eliminar este usuario?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteUser(id);
      Swal.fire("Éxito", "Usuario eliminado correctamente.", "success");
      loadUsers();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Gestión de Usuarios</h2>

        <Button variant="primary" onClick={openCreateModal}>
          Nuevo usuario
        </Button>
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
              <th>Correo</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.full_name || user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      variant="warning"
                      size="sm"
                      onClick={() => openEditModal(user)}
                    >
                      Editar
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(user.id)}
                    >
                      Eliminar
                    </Button>
                  </div>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center">
                  No hay usuarios registrados.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}

      <UserModal
        show={showModal}
        handleClose={closeModal}
        handleSave={handleSave}
        userEdit={userEdit}
      />
    </div>
  );
}

export default UsersPage;