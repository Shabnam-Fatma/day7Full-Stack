const API_URL = `${import.meta.env.VITE_API_URL}/tasks`;

export async function listTasks() {
    const response = await fetch(API_URL)

    if (!response.ok) {
        throw new Error("Failed to fetch tasks");
    }

    const data = await response.json()
    return data
}

export async function getTask(id) {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch task");
    }

    const data = await response.json();

    return data;
}

export async function createTask(payload) {
    const response = await fetch(API_URL, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(payload)
    })

     if (!response.ok) {
    throw new Error("Failed to create task");
    }

    const data = await response.json();

    return data;
}

export async function updateTask(id, payload) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",

        headers: {
        "Content-Type": "application/json"
        },

        body: JSON.stringify(payload)
    })

    if (!response.ok) {
        throw new Error("Failed to update task");
    }

    const data = await response.json();

    return data;
}

export async function deleteTask(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })

    if (!response.ok) {
        throw new Error("Failed to delete task")
    }

    return true
  }