export type Task = {
  id: number
  title: string
  description: string
  completed: boolean
  createdAt: Date
  priority: 'low' | 'medium' | 'high'
}

export type CreateTaskDto = Pick<Task, 'title' | 'description' | 'priority'>

export type UpdateTaskDto = Partial<
  Pick<Task, 'title' | 'description' | 'priority' | 'completed'>
>
