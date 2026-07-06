const API_URL = "http://localhost:3000/api/sport-rooms";

function getAuthHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getSportRooms() {
  const response = await fetch(API_URL, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al listar asignaciones");
  }

  return data;
}

export async function createSportRoom(sportRoom) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(sportRoom),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al crear asignación");
  }

  return data;
}

export async function updateSportRoom(id, sportRoom) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(sportRoom),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al actualizar asignación");
  }

  return data;
}

export async function deleteSportRoom(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al eliminar asignación");
  }

  return data;
}