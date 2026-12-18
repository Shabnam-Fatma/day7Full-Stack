import * as taskService from "../services/taskService.js";

export async function getTasks(req, res, next) {
    try {
        const tasks = await taskService.fetchAllTasks();
        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
}

export async function getTask(req, res, next) {
    try {
        const task = await taskService.fetchTaskById(req.params.id);
        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
}

export async function createTask(req, res, next) {
    try {
        const task = await taskService.addTask(req.body);
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
}

export async function updateTask(req, res, next) {
    try {
        const task = await taskService.editTask(
            req.params.id,
            req.body
        );

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
}

export async function deleteTask(req, res, next) {
    try {
        await taskService.removeTask(req.params.id);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
}
