import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type ThemeState = 'light' | 'dark'

type ThemeStore = {
  theme: ThemeState
  setTheme: (theme: ThemeState) => void
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'light',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'theme',
    },
  ),
)
