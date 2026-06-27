import { useEffect, useState } from 'react'
import { AssessmentForm } from '../components/AssessmentForm'
import { Hero } from '../components/Hero'
import { PageShell } from '../components/PageShell'
import { Paywall } from '../components/Paywall'
import { ResultCard } from '../components/ResultCard'
import { trackEvent } from '../lib/analytics'
import {
  calculateRenewalRisk,
  hasFormErrors,
  validateAssessmentForm,
} from '../lib/calculateRenewal'
import type { AssessmentInput, AssessmentResult, FormErrors } from '../types/assessment'

export function HomePage() {
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [formErrors, setFormErrors] = useState<FormErrors>({})

  useEffect(() => {
    trackEvent('app_open')
  }, [])

  const handleSubmit = (input: AssessmentInput) => {
    const errors = validateAssessmentForm(input)
    setFormErrors(errors)

    if (hasFormErrors(errors)) {
      setResult(null)
      trackEvent('assessment_validation_error', {
        error_count: Object.keys(errors).length,
      })
      return
    }

    const assessment = calculateRenewalRisk(input)
    setResult(assessment)

    trackEvent('assessment_submit', {
      visa_type: input.visaType,
      employment_status: input.employmentStatus,
      industry: input.industry,
      monthly_salary: input.monthlySalary,
      mpf_months: input.mpfMonths,
      risk_level: assessment.level,
      safety_score: assessment.safetyScore,
    })

    trackEvent('assessment_result_view', {
      risk_level: assessment.level,
      safety_score: assessment.safetyScore,
    })

    requestAnimationFrame(() => {
      document.getElementById('result-section')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  }

  return (
    <PageShell>
      <main className="relative mx-auto max-w-4xl pb-20">
        <Hero />
        <AssessmentForm onSubmit={handleSubmit} errors={formErrors} />

        {result && (
          <div id="result-section" className="mt-8 space-y-6">
            <ResultCard result={result} />
            <Paywall result={result} />
          </div>
        )}
      </main>
    </PageShell>
  )
}
