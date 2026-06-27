import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'
import type { AssessmentResult } from '../types/assessment'

interface ResultCardProps {
  result: AssessmentResult
}

const LEVEL_CONFIG = {
  green: {
    icon: CheckCircle2,
    bg: 'from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/30',
    border: 'border-emerald-200/60 dark:border-emerald-500/30',
    iconColor: 'text-emerald-500',
    badge: 'bg-emerald-500',
    badgeText: '高通过率',
    lightColor: 'bg-emerald-400',
  },
  yellow: {
    icon: AlertTriangle,
    bg: 'from-amber-50 to-yellow-50 dark:from-amber-950/40 dark:to-yellow-950/30',
    border: 'border-amber-200/60 dark:border-amber-500/30',
    iconColor: 'text-amber-500',
    badge: 'bg-amber-500',
    badgeText: '需重点优化',
    lightColor: 'bg-amber-400',
  },
  red: {
    icon: XCircle,
    bg: 'from-red-50 to-rose-50 dark:from-red-950/40 dark:to-rose-950/30',
    border: 'border-red-200/60 dark:border-red-500/30',
    iconColor: 'text-red-500',
    badge: 'bg-red-500',
    badgeText: '危险预警',
    lightColor: 'bg-red-500',
  },
} as const

export function ResultCard({ result }: ResultCardProps) {
  const config = LEVEL_CONFIG[result.level]
  const Icon = config.icon

  return (
    <section className="animate-fade-in-up px-4 sm:px-6">
      <div
        className={`mx-auto max-w-2xl overflow-hidden rounded-3xl border bg-gradient-to-br ${config.bg} ${config.border} p-6 shadow-xl backdrop-blur-xl sm:p-8`}
      >
        <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left">
          <div
            className={`mb-4 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/80 shadow-sm dark:bg-zinc-900/60 sm:mb-0 sm:mr-5`}
          >
            <Icon className={`h-9 w-9 ${config.iconColor}`} />
          </div>

          <div className="flex-1">
            <div className="mb-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full ${config.badge} px-3 py-1 text-xs font-semibold text-white`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${config.lightColor} animate-pulse-soft`}
                />
                {config.badgeText}
              </span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                {result.label}
              </span>
            </div>

            <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
              续签安全指数：{result.safetyScore}%
            </h3>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/60 dark:bg-zinc-800/60">
              <div
                className={`h-full rounded-full transition-all duration-700 ${config.badge}`}
                style={{ width: `${result.safetyScore}%` }}
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {result.message}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
