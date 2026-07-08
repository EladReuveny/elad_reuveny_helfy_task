import express, {} from "express";
import { addTask, deleteTask, getTasks, toggleTask, updateTask, } from "../service/tasks.service.js";
import validateTask from "../middlewares/validate-task.middleware.js";
export const tasksRouter = express.Router();
tasksRouter.get("/", (req, res) => {
    res.json(getTasks());
});
tasksRouter.post("/", validateTask, (req, res) => {
    const { title, description, priority = "low" } = req.body;
    const newTask = addTask({
        title,
        description,
        priority,
    });
    res.status(201).json(newTask);
});
tasksRouter.put("/:id", validateTask, (req, res) => {
    const id = Number(req.params.id);
    const updated = updateTask(id, req.body);
    if (!updated) {
        return res.status(404).json({ message: "Task not found" });
    }
    res.json(updated);
});
tasksRouter.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    const success = deleteTask(id);
    if (!success) {
        return res.status(404).json({ message: "Task not found" });
    }
    res.status(204).send();
});
tasksRouter.patch("/:id/toggle", (req, res) => {
    const id = Number(req.params.id);
    const updated = toggleTask(id);
    if (!updated) {
        return res.status(404).json({ message: "Task not found" });
    }
    res.json(updated);
});
//# sourceMappingURL=tasks.routes.js.map