import { useUpdateTask } from '#/services/tasks.queries'
import type { Task } from '#/types/tasks.types'
import { useForm } from '@tanstack/react-form'
import { Calendar, Edit, X } from 'lucide-react'
import { useRef } from 'react'
import { toast } from 'react-toastify'
import z from 'zod'

const taskFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string(),
  priority: z.enum(['low', 'medium', 'high']),
})

type TaskItemProps = {
  task: Task
  onDelete: (taskId: number) => void
  onToggle: (taskId: number) => void
}

export default function TaskItem({ task, onDelete, onToggle }: TaskItemProps) {
  const updateTaskDialog = useRef<HTMLDialogElement>(null)

  const updateTask = useUpdateTask()

  const updateTaskForm = useForm({
    defaultValues: {
      title: task.title,
      description: task.description,
      priority: task.priority,
    },

    validators: {
      onChange: taskFormSchema,
      onSubmit: taskFormSchema,
    },

    onSubmit: async ({ value }) => {
      updateTask.mutate({
        taskId: task.id,
        data: {
          title: value.title,
          description: value.description ?? '',
          priority: value.priority as 'low' | 'medium' | 'high',
        },
      })

      toast.success('Task updated successfully')

      updateTaskDialog.current?.close()

      updateTaskForm.reset()
    },
  })

  const handleDeleteTask = () => {
    const isConfirmed = confirm('Are you sure you want to delete this task?')

    if (isConfirmed) onDelete(task.id)
  }

  return (
    <div className="task-card">
      <span className={`task-priority ${task.priority}`}>{task.priority}</span>

      <h3 className="task-title">{task.title}</h3>

      <p className="task-description">{task.description}</p>

      <div className="task-date">
        <Calendar size={20} />
        <span>
          {new Date(task.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}{' '}
          -{' '}
          {new Date(task.createdAt).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: 'numeric',
          })}
        </span>
      </div>

      <div className="actions">
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          className={`task-state ${task.completed ? 'completed' : 'pending'}`}
        >
          {task.completed ? 'Mark as incompleted' : 'Mark as completed'}
        </button>
        <button
          type="button"
          onClick={() => updateTaskDialog.current?.showModal()}
        >
          <Edit size={20} /> Edit
        </button>
        <button type="button" onClick={handleDeleteTask}>
          Delete
        </button>
      </div>

      <dialog ref={updateTaskDialog}>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            updateTaskForm.handleSubmit()
          }}
          className="task-form"
        >
          <button
            type="button"
            onClick={() => updateTaskDialog.current?.close()}
          >
            <X />
          </button>

          <updateTaskForm.Field name="title">
            {(field) => (
              <input
                placeholder="Title"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            )}
          </updateTaskForm.Field>

          <updateTaskForm.Field name="description">
            {(field) => (
              <input
                placeholder="Description"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            )}
          </updateTaskForm.Field>

          <updateTaskForm.Field name="priority">
            {(field) => (
              <select
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value as any)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            )}
          </updateTaskForm.Field>

          <button type="submit">Update Task</button>
        </form>
      </dialog>
    </div>
  )
}
