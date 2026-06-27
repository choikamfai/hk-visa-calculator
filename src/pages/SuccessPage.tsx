import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, FileText, Home } from 'lucide-react'
import { PageShell } from '../components/PageShell'
import { GUIDE_SECTIONS } from '../data/guideContent'
import { trackEvent } from '../lib/analytics'
import { markGuideAsPaid } from '../lib/paymentAccess'

export function SuccessPage() {
  useEffect(() => {
    markGuideAsPaid()

    trackEvent('checkout_success')
    trackEvent('purchase', {
      value: 49,
      currency: 'HKD',
      item_name: '续签补件与合规操作指南',
    })
  }, [])

  const handleDownloadPdf = () => {
    trackEvent('guide_print')
    window.print()
  }

  return (
    <PageShell>
      <main className="guide-print-area relative mx-auto max-w-3xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
        {/* Print-only cover */}
        <div className="print-report-cover mb-0 hidden print:block">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Confidential · 内部合规资料
          </p>
          <h1 className="mt-3 text-2xl font-bold text-zinc-900">
            香港人才续签合规操作指南
          </h1>
          <p className="mt-2 text-sm text-zinc-600">
            续签补件与合规操作完整版 · 2026
          </p>
          <hr className="mt-6 border-zinc-300" />
        </div>

        {/* Success header */}
        <div className="animate-fade-in-up mb-10 text-center no-print">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-200/60 bg-emerald-50/80 shadow-lg backdrop-blur-xl dark:border-emerald-500/30 dark:bg-emerald-950/40">
            <CheckCircle2 className="h-11 w-11 text-emerald-500" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            🎉 支付成功！已为您量身定制全套合规方案
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            以下内容已永久解锁。您的访问权限已保存在本设备，可随时返回查看。
          </p>

          <div className="mx-auto mt-8 max-w-md">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="animate-breathe flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-8 py-5 text-base font-bold text-white shadow-xl shadow-emerald-500/30 transition-transform hover:scale-[1.02] active:scale-[0.98] sm:text-lg"
            >
              📥 立即下载保存完整版指南 (PDF)
            </button>
            <p className="mt-3 px-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              为保护您的隐私，本系统不保留账号数据，请务必立即下载保存至本地设备
            </p>
          </div>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-zinc-200/80 bg-white/60 px-5 py-2.5 text-sm font-medium text-zinc-700 backdrop-blur-sm transition-colors hover:bg-white/80 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:bg-zinc-900/80"
          >
            <Home className="h-4 w-4" />
            返回测算器
          </Link>
        </div>

        {/* Guide modules */}
        <div className="space-y-8">
          {GUIDE_SECTIONS.map((section, sectionIndex) => (
            <section
              key={section.id}
              className="guide-module overflow-hidden rounded-3xl border border-white/40 bg-white/50 shadow-xl shadow-zinc-200/40 backdrop-blur-2xl dark:border-zinc-700/40 dark:bg-zinc-900/50 dark:shadow-black/20"
            >
              <div className="border-b border-zinc-200/60 bg-gradient-to-r from-zinc-50/80 to-emerald-50/50 px-6 py-5 dark:border-zinc-700/60 dark:from-zinc-800/50 dark:to-emerald-950/30">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    {sectionIndex + 1}
                  </span>
                  <h2 className="text-lg font-semibold leading-snug text-zinc-900 dark:text-white">
                    {section.title}
                  </h2>
                </div>
              </div>

              <div className="space-y-5 p-6">
                {section.items.map((item, itemIndex) => (
                  <article
                    key={item.heading}
                    className="guide-article rounded-2xl border border-zinc-100 bg-white/60 p-5 dark:border-zinc-800 dark:bg-zinc-950/40"
                  >
                    <h3 className="flex items-start gap-2 text-sm font-semibold text-zinc-900 dark:text-white">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 print:hidden" />
                      {item.heading}
                    </h3>
                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {item.body}
                    </p>
                    {section.id === 'loq' && (
                      <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500">
                        模板 {itemIndex + 1} / {section.items.length} ·
                        请将 [方括号] 内容替换为您的真实资料
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="print-report-footer mt-10 hidden text-center text-xs text-zinc-500 print:block">
          香港人才续签合规操作指南 · 付费解锁内容 · 仅供参考，不构成法律意见
        </p>
      </main>
    </PageShell>
  )
}
