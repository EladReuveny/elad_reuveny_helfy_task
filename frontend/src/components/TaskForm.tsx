import type { CreateTaskDto } from '#/types/tasks.types'
import { useForm } from '@tanstack/react-form'
import { toast } from 'react-toastify'
import { z } from 'zod'

const taskFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string(),
  priority: z.enum(['low', 'medium', 'high']),
})

type TaskFormProps = {
  onAdd: (task: CreateTaskDto) => void
}

export default function TaskForm({ onAdd }: TaskFormProps) {
  const addTaskForm = useForm({
    defaultValues: {
      title: '',
      description: '',
      priority: 'low',
    },

    validators: {
      onChange: taskFormSchema,
      onSubmit: taskFormSchema,
    },

    onSubmit: async ({ value }) => {
      onAdd({
        title: value.title,
        description: value.description ?? '',
        priority: value.priority as 'low' | 'medium' | 'high',
      })

      toast.success('Task added successfully')

      addTaskForm.reset()
    },
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        addTaskForm.handleSubmit()
      }}
      className="task-form"
    >
      <addTaskForm.Field name="title">
        {(field) => (
          <input
            placeholder="Title"
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
          />
        )}
      </addTaskForm.Field>

      <addTaskForm.Field name="description">
        {(field) => (
          <input
            placeholder="Description"
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
          />
        )}
      </addTaskForm.Field>

      <addTaskForm.Field name="priority">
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
      </addTaskForm.Field>

      <button type="submit">Add Task</button>
    </form>
  )
}
