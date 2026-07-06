import express, { type Request, type Response } from "express";
import {
  addTask,
  deleteTask,
  getTasks,
  toggleTask,
  updateTask,
} from "../service/tasks.service.js";
import validateTask from "../middlewares/validate-task.middleware.js";

export const tasksRouter = express.Router();

tasksRouter.get("/", (req: Request, res: Response) => {
  res.json(getTasks());
});

tasksRouter.post("/", validateTask, (req: Request, res: Response) => {
  const { title, description, priority = "low" } = req.body;

  const newTask = addTask({
    title,
    description,
    priority,
  });

  res.status(201).json(newTask);
});

tasksRouter.put("/:id", validateTask, (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const updated = updateTask(id, req.body);

  if (!updated) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(updated);
});
tasksRouter.delete("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const success = deleteTask(id);

  if (!success) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.status(204).send();
});

tasksRouter.patch("/:id/toggle", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const updated = toggleTask(id);

  if (!updated) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(updated);
});
