// Centralized API layer for consuming the Spring Boot REST endpoints.

const BASE_URL = "http://localhost:8080/api/tasks";

async function handleResponse(response) {
  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const body = await response.json();
      message = body.message || message;
    } catch (e) {
      // response had no JSON body
    }
    throw new Error(message);
  }
  if (response.status === 204) {
    return null;
  }
  return response.json();
}

export function getTasks({ status, priority } = {}) {
  const params = new URLSearchParams();
  if (status) params.append("status", status);
  if (priority) params.append("priority", priority);
  const query = params.toString();
  return fetch(`${BASE_URL}${query ? `?${query}` : ""}`).then(handleResponse);
}

export function getSummary() {
  return fetch(`${BASE_URL}/summary`).then(handleResponse);
}

export function createTask(task) {
  return fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  }).then(handleResponse);
}

export function updateTask(id, task) {
  return fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  }).then(handleResponse);
}

export function toggleTaskStatus(id) {
  return fetch(`${BASE_URL}/${id}/toggle`, {
    method: "PATCH",
  }).then(handleResponse);
}

export function deleteTask(id) {
  return fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  }).then(handleResponse);
}
