const API_URL = "http://localhost:3000/api/coach";

function getAuthHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getCoachClasses() {
  const response = await fetch(`${API_URL}/my-classes`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al cargar mis clases.");
  }

  return data;
}

export async function getCoachSchedule() {
  const response = await fetch(`${API_URL}/my-schedules`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al cargar mi horario.");
  }

  return data;
}

export async function getCoachRooms() {
  const response = await fetch(`${API_URL}/my-rooms`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al cargar mis salas.");
  }

  return data;
}