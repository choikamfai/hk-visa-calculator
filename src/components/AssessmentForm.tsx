import { useState } from 'react'
import { Calculator, ChevronDown } from 'lucide-react'
import {
  EMPLOYMENT_OPTIONS,
  INDUSTRY_OPTIONS,
  VISA_OPTIONS,
} from '../constants/options'
import type {
  AssessmentInput,
  EmploymentStatus,
  FormErrors,
  Industry,
  VisaType,
} from '../types/assessment'

interface AssessmentFormProps {
  onSubmit: (input: AssessmentInput) => void
  errors: FormErrors
}

const defaultForm: AssessmentInput = {
  visaType: '' as VisaType,
  employmentStatus: '' as EmploymentStatus,
  monthlySalary: 0,
  industry: '' as Industry,
  mpfMonths: 0,
}

export function AssessmentForm({ onSubmit, errors }: AssessmentFormProps) {
  const [form, setForm] = useState<AssessmentInput>(defaultForm)
  const [salaryInput, setSalaryInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ...form,
      monthlySalary: salaryInput === '' ? NaN : Number(salaryInput),
    })
  }

  const selectClass =
    'w-full appearance-none rounded-2xl border border-zinc-200/80 bg-white/70 px-4 py-3.5 pr-10 text-sm text-zinc-900 shadow-sm backdrop-blur-sm transition-colors focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 dark:border-zinc-700/80 dark:bg-zinc-900/60 dark:text-white dark:focus:border-emerald-500'

  const labelClass =
    'mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300'

  const errorClass = 'mt-1.5 text-xs text-red-500'

  return (
    <section className="px-4 sm:px-6">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-2xl rounded-3xl border border-white/40 bg-white/50 p-6 shadow-xl shadow-zinc-200/50 backdrop-blur-2xl sm:p-8 dark:border-zinc-700/40 dark:bg-zinc-900/50 dark:shadow-black/30"
      >
        <h2 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-white">
          填写基础信息
        </h2>

        <div className="space-y-6">
          {/* Visa Type */}
          <div>
            <label htmlFor="visaType" className={labelClass}>
              签证类型 <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                id="visaType"
                value={form.visaType}
                onChange={(e) =>
                  setForm({ ...form, visaType: e.target.value as VisaType })
                }
                className={selectClass}
              >
                <option value="">请选择签证类型</option>
                {VISA_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
            </div>
            {errors.visaType && (
              <p className={errorClass}>{errors.visaType}</p>
            )}
          </div>

          {/* Employment Status */}
          <div>
            <span className={labelClass}>
              当前状态 <span className="text-red-500">*</span>
            </span>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {EMPLOYMENT_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={`flex cursor-pointer flex-col rounded-2xl border p-4 transition-all ${
                    form.employmentStatus === opt.value
                      ? 'border-emerald-400 bg-emerald-50/80 shadow-sm dark:border-emerald-500/50 dark:bg-emerald-950/30'
                      : 'border-zinc-200/80 bg-white/50 hover:border-zinc-300 dark:border-zinc-700/80 dark:bg-zinc-900/40 dark:hover:border-zinc-600'
                  }`}
                >
                  <input
                    type="radio"
                    name="employmentStatus"
                    value={opt.value}
                    checked={form.employmentStatus === opt.value}
                    onChange={() =>
                      setForm({ ...form, employmentStatus: opt.value })
                    }
                    className="sr-only"
                  />
                  <span className="text-sm font-medium text-zinc-900 dark:text-white">
                    {opt.label}
                  </span>
                  <span className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {opt.description}
                  </span>
                </label>
              ))}
            </div>
            {errors.employmentStatus && (
              <p className={errorClass}>{errors.employmentStatus}</p>
            )}
          </div>

          {/* Monthly Salary */}
          <div>
            <label htmlFor="monthlySalary" className={labelClass}>
              当前月薪 (HKD) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-zinc-400">
                HK$
              </span>
              <input
                id="monthlySalary"
                type="number"
                min="0"
                step="1000"
                placeholder="例如 35000"
                value={salaryInput}
                onChange={(e) => setSalaryInput(e.target.value)}
                className={`${selectClass} pl-12`}
              />
            </div>
            {errors.monthlySalary && (
              <p className={errorClass}>{errors.monthlySalary}</p>
            )}
          </div>

          {/* Industry */}
          <div>
            <label htmlFor="industry" className={labelClass}>
              所属行业 <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                id="industry"
                value={form.industry}
                onChange={(e) =>
                  setForm({ ...form, industry: e.target.value as Industry })
                }
                className={selectClass}
              >
                <option value="">请选择所属行业</option>
                {INDUSTRY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
            </div>
            {errors.industry && <p className={errorClass}>{errors.industry}</p>}
          </div>

          {/* MPF Months */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <label htmlFor="mpfMonths" className={labelClass + ' mb-0'}>
                MPF 连续缴纳月数 <span className="text-red-500">*</span>
              </label>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                {form.mpfMonths} 个月
              </span>
            </div>
            <input
              id="mpfMonths"
              type="range"
              min="0"
              max="24"
              step="1"
              value={form.mpfMonths}
              onChange={(e) =>
                setForm({ ...form, mpfMonths: Number(e.target.value) })
              }
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-emerald-500 dark:bg-zinc-700"
            />
            <div className="mt-1 flex justify-between text-xs text-zinc-400">
              <span>0 个月</span>
              <span>24 个月</span>
            </div>
            {errors.mpfMonths && (
              <p className={errorClass}>{errors.mpfMonths}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-xl hover:shadow-emerald-500/30 active:scale-[0.98]"
        >
          <Calculator className="h-5 w-5" />
          立即测算
        </button>
      </form>
    </section>
  )
}
