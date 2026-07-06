import type { Task } from '#/types/tasks.types'
import { useEffect, useRef, useState } from 'react'
import TaskItem from './TaskItem'

type TaskListProps = {
  tasks: Task[]
  onDelete: (id: number) => void
  onToggle: (id: number) => void
}

export default function TaskList({ tasks, onDelete, onToggle }: TaskListProps) {
  const [index, setIndex] = useState(0)

  const containerRef = useRef<HTMLDivElement>(null)

  const currentTask = tasks[index]

  useEffect(() => {
    if (tasks.length === 0) return

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % tasks.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [tasks])

  if (tasks.length === 0) {
    return <div className="empty">No tasks available</div>
  }

  return (
    <div className="carousel-container">
      <div className="carousel-track" ref={containerRef}>
        <div className="carousel-slide">
          <TaskItem
            task={currentTask}
            onDelete={onDelete}
            onToggle={onToggle}
          />
        </div>
      </div>

      <div className="carousel-indicators">
        {tasks.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  )
}
