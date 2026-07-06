const API_URL = "http://localhost:3000/api/member";

function getAuthHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getMemberClasses() {
  const response = await fetch(`${API_URL}/classes`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al cargar clases disponibles");
  }

  return data;
}