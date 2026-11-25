const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function request(path, options = {}) {
  if (!API_BASE_URL) {
    throw new Error("כתובת השרת אינה מוגדרת.");
  }

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, options);
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }

    throw new Error("לא ניתן להתחבר לשרת. נסו שוב מאוחר יותר.", {
      cause: error,
    });
  }

  if (!response.ok) {
    const problem = await response.json().catch(() => null);

    if (response.status === 400) {
      throw new Error("הנתונים שהוזנו אינם תקינים.");
    }

    if (response.status === 404) {
      throw new Error("הקריאה המבוקשת לא נמצאה.");
    }

    if (response.status >= 500) {
      throw new Error("אירעה שגיאה בשרת. נסו שוב מאוחר יותר.");
    }

    throw new Error(problem?.detail || "אירעה שגיאה בביצוע הפעולה.");
  }

  if (response.status === 204) {
    return;
  }

  return response.json();
}

export function getTickets({ status, priority, signal } = {}) {
  const params = new URLSearchParams();

  if (status) {
    params.set("status", status);
  }

  if (priority) {
    params.set("priority", priority);
  }

  const query = params.toString();
  const path = query ? `/api/tickets?${query}` : "/api/tickets";

  return request(path, { signal });
}

export function createTicket(ticket) {
  return request("/api/tickets", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ticket),
  });
}

export function updateTicketStatus(id, status) {
  return request(`/api/tickets/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });
}

export function deleteTicket(id) {
  return request(`/api/tickets/${id}`, {
    method: "DELETE",
  });
}
