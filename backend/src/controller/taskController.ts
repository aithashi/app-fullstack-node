import { Request, Response } from "express";
import * as taskService from "../services/taskService";

export const getTasks = (_req: Request, res: Response) => {
  res.status(200).json(taskService.getAllTasks());
};

export const createTask = (req: Request, res: Response) => {
  const { title, description, completed } = req.body;
  if (!title || typeof title !== "string") {
    return res.status(400).json({ error: "Invalid title" });
  }

  const task = taskService.createTask({ title, description, completed });

  res.status(201).json(task);
};

export const updateTask = (req: Request, res: Response) => {
  const { id } = req.params;
  const { completed, description } = req.body;

  if (typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'Invalid completed flag' });
  }

  const task = taskService.updateTask(id, completed, description);

  if (!task) {
    return res.status(404).json({ error: 'Update failed: Task not found' });
  }

  res.status(200).json(task);
};

export const deleteTask = (req: Request, res: Response) => {
  const { id } = req.params;

  const success = taskService.deleteTask(id);

  if (!success) {
    return res.status(404).json({ error: 'Delete failed: Task not found' });
  }

  res.status(204).send();
};
