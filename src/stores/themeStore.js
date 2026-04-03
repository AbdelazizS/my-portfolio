import { create } from 'zustand'

const STORAGE_KEY = 'portfolio-theme'

function readStoredTheme() {
  if (typeof window === 'undefined') return 'light'
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'dark' || stored === 'light') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

export const useThemeStore = create((set, get) => ({
  theme: 'light',

  initTheme: () => {
    const theme = readStoredTheme()
    applyTheme(theme)
    set({ theme })
  },

  setTheme: (theme) => {
    if (theme !== 'dark' && theme !== 'light') return
    localStorage.setItem(STORAGE_KEY, theme)
    applyTheme(theme)
    set({ theme })
  },

  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    get().setTheme(next)
  },
}))
