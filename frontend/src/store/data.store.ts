import type { Task } from '#/types/tasks.types'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type DataStore = {
  tasks: Task[]
  setTasks: (tasks: Task[]) => void
}

export const useDataStore = create<DataStore>()(
  persist(
    (set) => ({
      tasks: [],
      setTasks: (tasks) => set({ tasks }),
    }),
    {
      name: 'tasks-store',
    },
  ),
)
