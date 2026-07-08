import type { NextFunction, Request, Response } from "express";

export default function validateTask(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const { title, description, priority } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      message: "Title and description are required",
    });
  }

  if (priority && !["low", "medium", "high"].includes(priority)) {
    return res.status(400).json({
      message: "Priority must be low | medium | high",
    });
  }

  next();
}
