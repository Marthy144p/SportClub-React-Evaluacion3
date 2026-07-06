const API_URL = "http://localhost:3000/api/class-schedules";

function getAuthHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getClassSchedules() {
  const response = await fetch(API_URL, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al listar horarios");
  }

  return data;
}

export async function createClassSchedule(schedule) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(schedule),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al crear horario");
  }

  return data;
}

export async function updateClassSchedule(id, schedule) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(schedule),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al actualizar horario");
  }

  return data;
}

export async function deleteClassSchedule(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al eliminar horario");
  }

  return data;
}