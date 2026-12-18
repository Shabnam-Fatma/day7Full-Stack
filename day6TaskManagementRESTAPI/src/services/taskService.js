
import {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} from "../repositories/taskRepository.js";

const allowedStatus = [
    "Open",
    "In Progress",
    "Completed",
    "Blocked"
];

const allowedPriority = [
    "Low",
    "Medium",
    "High"
];

function createError(message, statusCode = 400) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

function isValidDate(value) {
    if (typeof value !== "string") {
        return false;
    }

    const date = new Date(`${value}T00:00:00.000Z`);

    return !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
}

function validateId(id) {
    const taskId = Number(id);

    if (!Number.isInteger(taskId) || taskId <= 0) {
        throw createError("Invalid task ID");
    }

    return taskId;
}

async function fetchAllTasks() {
    return getAllTasks();
}

async function fetchTaskById(id) {
    const taskId = validateId(id);
    const task = await getTaskById(taskId);

    if (!task) {
        throw createError("Task not found", 404);
    }

    return task;
}

async function addTask(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw createError("Invalid request body");
    }

    const {
        title,
        description,
        owner,
        due_date,
        status,
        priority
    } = data;

    if (typeof title !== "string" || !title.trim()) {
        throw createError("Title is required");
    }

    if (title.trim().length > 200) {
        throw createError("Title cannot exceed 200 characters");
    }

    if (
        description !== undefined &&
        description !== null &&
        typeof description !== "string"
    ) {
        throw createError("Description must be a string");
    }

    if (
        owner !== undefined &&
        owner !== null &&
        typeof owner !== "string"
    ) {
        throw createError("Owner must be a string");
    }

    if (owner && owner.trim().length > 100) {
        throw createError("Owner cannot exceed 100 characters");
    }

    if (
        due_date !== undefined &&
        due_date !== null &&
        due_date !== "" &&
        !isValidDate(due_date)
    ) {
        throw createError("Invalid due date. Use YYYY-MM-DD format");
    }

    if (status !== undefined && !allowedStatus.includes(status)) {
        throw createError("Invalid status");
    }

    if (priority !== undefined && !allowedPriority.includes(priority)) {
        throw createError("Invalid priority");
    }

    const task = {
        title: title.trim(),
        description: description ?? null,
        owner: owner?.trim() || null,
        due_date: due_date || null,
        status: status ?? "Open",
        priority: priority ?? "Medium"
    };

    return createTask(task);
}

async function editTask(id, data) {
    const taskId = validateId(id);

    if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw createError("Invalid request body");
    }

    const allowedFields = [
        "title",
        "description",
        "owner",
        "due_date",
        "status",
        "priority"
    ];

    const fields = Object.keys(data);

    if (fields.length === 0) {
        throw createError("Provide at least one field to update");
    }

    if (fields.some(field => !allowedFields.includes(field))) {
        throw createError("Invalid field provided");
    }

    if (data.title !== undefined) {
        if (typeof data.title !== "string" || !data.title.trim()) {
            throw createError("Title cannot be empty");
        }

        if (data.title.trim().length > 200) {
            throw createError("Title cannot exceed 200 characters");
        }

        data.title = data.title.trim();
    }

    if (
        data.description !== undefined &&
        data.description !== null &&
        typeof data.description !== "string"
    ) {
        throw createError("Description must be a string");
    }

    if (
        data.owner !== undefined &&
        data.owner !== null &&
        typeof data.owner !== "string"
    ) {
        throw createError("Owner must be a string");
    }

    if (data.owner !== undefined && data.owner !== null) {
        if (data.owner.trim().length > 100) {
            throw createError("Owner cannot exceed 100 characters");
        }

        data.owner = data.owner.trim() || null;
    }

    if (
        data.due_date !== undefined &&
        data.due_date !== null &&
        data.due_date !== "" &&
        !isValidDate(data.due_date)
    ) {
        throw createError("Invalid due date. Use YYYY-MM-DD format");
    }

    if (data.due_date === "") {
        data.due_date = null;
    }

    if (data.status !== undefined && !allowedStatus.includes(data.status)) {
        throw createError("Invalid status");
    }

    if (
        data.priority !== undefined &&
        !allowedPriority.includes(data.priority)
    ) {
        throw createError("Invalid priority");
    }

    const existingTask = await getTaskById(taskId);

    if (!existingTask) {
        throw createError("Task not found", 404);
    }

    return updateTask(taskId, data);
}

async function removeTask(id) {
    const taskId = validateId(id);

    const existingTask = await getTaskById(taskId);

    if (!existingTask) {
        throw createError("Task not found", 404);
    }

    return deleteTask(taskId);
}

export {
    fetchAllTasks,
    fetchTaskById,
    addTask,
    editTask,
    removeTask
};
