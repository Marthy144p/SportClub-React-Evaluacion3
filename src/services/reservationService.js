const API_URL = "http://localhost:3000/api/reservations";

function getAuthHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function createReservation(classScheduleId) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({
      class_schedule_id: classScheduleId,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al crear reserva");
  }

  return data;
}

export async function getMyReservations() {
  const response = await fetch(`${API_URL}/my-reservations`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al cargar mis reservas");
  }

  return data;
}

export async function cancelReservation(id) {
  const response = await fetch(`${API_URL}/${id}/cancel`, {
    method: "PATCH",
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al cancelar reserva");
  }

  return data;
}