import pool from "../config/database.js";

async function getAllTasks() {
    const [rows] = await pool.execute("SELECT * FROM tasks ORDER BY id DESC");
    return rows
}

async function getTaskById(id) {
    const [rows] = await pool.execute(
        "SELECT * FROM tasks WHERE id = ?",
        [id]
    );
    return rows[0]
}

async function createTask(task) {
    const {
    title,
    description,
    owner,
    due_date,
    status,
    priority
} = task;
    const [result] = await pool.execute(
        "INSERT INTO tasks (title, description, owner, due_date, status, priority) VALUES (?, ?, ?, ?, ?, ?)",
        [title, description ?? null, owner ?? null, due_date ?? null, status, priority]
    )
    return getTaskById(result.insertId)
}

async function updateTask(id, task) {
    const allowedFields = [
    "title",
    "description",
    "owner",
    "due_date",
    "status",
    "priority"
    ];
    const fields = Object.keys(task)
    const validFields = fields.filter(field => allowedFields.includes(field))
    if (validFields.length === 0) {
        return null;
    }
    const setClause = validFields.map(field => `${field} = ?`).join(", ")
    const values = validFields.map(field => task[field]);
    await pool.execute(
        `UPDATE tasks SET ${setClause} WHERE id = ?`,
        [...values, id]
    );
    return getTaskById(id)
}

    async function deleteTask(id) {
    const [result] = await pool.execute(
        "DELETE FROM tasks WHERE id = ?",
        [id]
    );

    return result.affectedRows > 0;
}


export {getAllTasks, getTaskById, createTask, updateTask, deleteTask}