import type {
  CreateTaskDto,
  Task,
  UpdateTaskDto,
} from "../types/tasks.types.js";

let tasks: Task[] = [];
let currentId = 1;

export const getTasks = (): Task[] => tasks;

export const addTask = (createTaskDto: CreateTaskDto): Task => {
  const newTask: Task = {
    id: currentId++,
    title: createTaskDto.title,
    description: createTaskDto.description,
    priority: createTaskDto.priority,
    completed: false,
    createdAt: new Date(),
  };

  tasks.push(newTask);
  return newTask;
};

export const findTask = (id: number) => tasks.find((t) => t.id === id);

export const updateTask = (id: number, updateTaskDto: UpdateTaskDto) => {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;

  tasks[index] = { ...tasks[index], ...updateTaskDto } as Task;
  return tasks[index];
};

export const deleteTask = (id: number): boolean => {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
};

export const toggleTask = (id: number) => {
  const task = tasks.find((t) => t.id === id);
  if (!task) return null;

  task.completed = !task.completed;
  return task;
};
