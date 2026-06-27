import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Lock, Sparkles } from 'lucide-react'
import { STRIPE_PAYMENT_LINK, SUCCESS_PATH } from '../constants/payment'
import { trackEvent } from '../lib/analytics'
import { hasPaidForGuide } from '../lib/paymentAccess'
import type { AssessmentResult } from '../types/assessment'

const FEATURES = [
  '针对您当前行业薪水的入境处内部审核标准',
  '10 个最高频的入境处补件信 (LOQ) 标准回复模板',
  '自雇人士如何合规做账与发工资的实操步骤',
]

interface PaywallProps {
  result: AssessmentResult
}

export function Paywall({ result }: PaywallProps) {
  const [isPaid, setIsPaid] = useState(false)

  useEffect(() => {
    setIsPaid(hasPaidForGuide())
  }, [])

  const handleStripeClick = () => {
    trackEvent('paywall_click', {
      risk_level: result.level,
      safety_score: result.safetyScore,
      paid_user: false,
    })
    trackEvent('begin_checkout', {
      value: 49,
      currency: 'HKD',
      risk_level: result.level,
    })
  }

  const handleReturnClick = () => {
    trackEvent('paywall_click', {
      risk_level: result.level,
      safety_score: result.safetyScore,
      paid_user: true,
    })
    trackEvent('guide_revisit')
  }

  const ctaClass =
    'mt-8 flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-bold shadow-lg transition-all hover:shadow-xl active:scale-[0.98]'

  return (
    <section
      className="animate-fade-in-up px-4 sm:px-6"
      style={{ animationDelay: '0.15s' }}
    >
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-zinc-200/60 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 p-6 shadow-2xl sm:p-8 dark:border-zinc-700/40">
        <div className="mb-1 flex items-center gap-2 text-amber-400">
          <Sparkles className="h-4 w-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            {isPaid ? '已解锁' : '专属方案'}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white sm:text-2xl">
          {isPaid
            ? '您的《续签补件与合规操作指南》已就绪'
            : '获取为您量身定制的《续签补件与合规操作指南》'}
        </h3>

        <ul className="mt-6 space-y-3.5">
          {FEATURES.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20">
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              </span>
              <span className="text-sm leading-relaxed text-zinc-300">
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {isPaid ? (
          <Link
            to={SUCCESS_PATH}
            onClick={handleReturnClick}
            className={`${ctaClass} bg-gradient-to-r from-emerald-400 to-teal-400 text-zinc-900 shadow-emerald-500/20 hover:shadow-emerald-500/30`}
          >
            👉 欢迎回来，再次查看我的专属报告
          </Link>
        ) : (
          <a
            href={STRIPE_PAYMENT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleStripeClick}
            className={`${ctaClass} bg-gradient-to-r from-amber-400 to-orange-500 text-zinc-900 shadow-amber-500/20 hover:shadow-amber-500/30`}
          >
            <Lock className="h-5 w-5" />
            限时特惠 49 HKD 解锁完整报告
          </a>
        )}

        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-zinc-500">
          <Lock className="h-3 w-3" />
          {isPaid
            ? '访问权限已保存在本设备 · 无需重复付费'
            : '由 Stripe 安全托管 · 支付完成后自动跳转解锁页'}
        </p>
      </div>
    </section>
  )
}
