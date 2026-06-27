import { ShieldCheck } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative px-4 pt-16 pb-10 text-center sm:px-6 sm:pt-24 sm:pb-14">
      <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/60 bg-emerald-50/80 px-4 py-1.5 text-sm font-medium text-emerald-700 backdrop-blur-sm dark:border-emerald-500/20 dark:bg-emerald-950/40 dark:text-emerald-300">
        <ShieldCheck className="h-4 w-4" />
        <span>合规测算 · 专业顾问级分析</span>
      </div>

      <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl sm:leading-tight dark:text-white">
        2026 香港人才续签
        <span className="mt-1 block bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
          合规测算器
        </span>
      </h1>

      <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
        输入你的当前薪资与受雇状态，10 秒测算你的续签安全指数，避开入境处审核红线。
      </p>
    </section>
  )
}
