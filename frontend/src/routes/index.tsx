import TaskFilter from '#/components/TaskFilter'
import TaskForm from '#/components/TaskForm'
import TaskList from '#/components/TaskList'
import {
  useCreateTask,
  useDeleteTask,
  useTasks,
  useToggleTask,
} from '#/services/tasks.queries'
import { useThemeStore } from '#/store/theme.store'
import type { CreateTaskDto } from '#/types/tasks.types'
import { createFileRoute } from '@tanstack/react-router'
import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const theme = useThemeStore((state) => state.theme)
  const setTheme = useThemeStore((state) => state.setTheme)

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.style.setProperty('--bg-color', 'hsl(0, 0%, 0%)')
      document.documentElement.style.setProperty(
        '--text-color',
        'hsl(0, 0%, 100%)',
      )
    } else {
      document.documentElement.style.setProperty(
        '--bg-color',
        'hsl(0, 0%, 100%)',
      )
      document.documentElement.style.setProperty(
        '--text-color',
        'hsl(0, 0%, 0%)',
      )
    }
  }, [theme])

  const { data: tasks = [], isLoading, isError } = useTasks()

  const createTask = useCreateTask()
  const deleteTask = useDeleteTask()
  const toggleTask = useToggleTask()

  const [filter, setFilter] = useState('all')

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'completed') return t.completed
    if (filter === 'pending') return !t.completed
    return t
  })

  if (isLoading) return <h2>Loading...</h2>
  if (isError) return <h2>Error loading tasks</h2>

  return (
    <div>
      {theme === 'dark' ? (
        <button type="button">
          <Sun size={30} onClick={() => setTheme('light')} />
        </button>
      ) : (
        <button type="button">
          <Moon size={30} onClick={() => setTheme('dark')} />
        </button>
      )}

      <h1>Task Manager</h1>

      <TaskForm onAdd={(task: CreateTaskDto) => createTask.mutate(task)} />

      <TaskFilter setFilter={setFilter} />

      <TaskList
        tasks={filteredTasks}
        onDelete={(id: number) => deleteTask.mutate(id)}
        onToggle={(id: number) => toggleTask.mutate(id)}
      />
    </div>
  )
}
