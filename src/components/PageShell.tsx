import type { ReactNode } from 'react'
import { ThemeToggle } from './ThemeToggle'

interface PageShellProps {
  children: ReactNode
  footer?: ReactNode
}

export function PageShell({ children, footer }: PageShellProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-emerald-50/30 dark:from-zinc-950 dark:via-zinc-900 dark:to-emerald-950/20">
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden print:hidden"
        aria-hidden
      >
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-500/10" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl dark:bg-teal-500/10" />
      </div>

      <ThemeToggle />
      {children}

      {footer ?? (
        <footer className="no-print relative border-t border-zinc-200/60 py-6 text-center text-xs text-zinc-400 dark:border-zinc-800 dark:text-zinc-600">
          <p>© 2026 香港人才续签合规测算器 · 仅供参考，不构成法律意见</p>
        </footer>
      )}
    </div>
  )
}
