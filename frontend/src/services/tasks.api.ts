import type { CreateTaskDto, Task, UpdateTaskDto } from '#/types/tasks.types'
import { api } from './api.config'

export const fetchTasks = async (): Promise<Task[]> => {
  const response = await api.get('/tasks')
  return response.data
}

export const createTask = async (task: CreateTaskDto): Promise<Task> => {
  const response = await api.post('/tasks', task)
  return response.data
}

export const updateTask = async (
  taskId: number,
  data: UpdateTaskDto,
): Promise<Task> => {
  const response = await api.put(`/tasks/${taskId}`, data)
  return response.data
}

export const deleteTask = async (taskId: number): Promise<void> => {
  await api.delete(`/tasks/${taskId}`)
}

export const toggleTask = async (taskId: number): Promise<Task> => {
  const response = await api.patch(`/tasks/${taskId}/toggle`)
  return response.data
}
