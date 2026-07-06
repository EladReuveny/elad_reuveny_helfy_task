import type { CreateTaskDto, UpdateTaskDto } from '#/types/tasks.types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createTask,
  deleteTask,
  fetchTasks,
  toggleTask,
  updateTask,
} from './tasks.api'

const TASKS_KEY = ['tasks']

export const useTasks = () => {
  return useQuery({
    queryKey: TASKS_KEY,
    queryFn: () => fetchTasks(),
  })
}

export const useCreateTask = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (task: CreateTaskDto) => createTask(task),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TASKS_KEY })
    },
  })
}

export const useUpdateTask = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ taskId, data }: { taskId: number; data: UpdateTaskDto }) =>
      updateTask(taskId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TASKS_KEY })
    },
  })
}

export const useDeleteTask = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (taskId: number) => deleteTask(taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TASKS_KEY })
    },
  })
}

export const useToggleTask = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (taskId: number) => toggleTask(taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TASKS_KEY })
    },
  })
}
