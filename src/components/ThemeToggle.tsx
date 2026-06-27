import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/60 shadow-lg backdrop-blur-xl transition-all hover:scale-105 hover:bg-white/80 no-print dark:border-white/10 dark:bg-zinc-800/60 dark:hover:bg-zinc-800/80"
      aria-label={theme === 'light' ? '切换深色模式' : '切换浅色模式'}
    >
      {theme === 'light' ? (
        <Moon className="h-5 w-5 text-zinc-700" />
      ) : (
        <Sun className="h-5 w-5 text-amber-300" />
      )}
    </button>
  )
}
