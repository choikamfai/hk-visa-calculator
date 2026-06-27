import {
  calculateRenewalRisk,
  validateAssessmentForm,
  hasFormErrors,
} from '../src/lib/calculateRenewal.ts'
import type { AssessmentInput } from '../src/types/assessment.ts'

const base: Partial<AssessmentInput> = {
  visaType: 'qmas',
  employmentStatus: 'full-time',
  industry: 'finance',
}

let passed = 0
let failed = 0

function assert(name: string, condition: boolean) {
  if (condition) {
    console.log(`  ✓ ${name}`)
    passed++
  } else {
    console.log(`  ✗ ${name}`)
    failed++
  }
}

console.log('\n=== 1. 测算算法 ===')

assert(
  '绿灯: 35000 HKD + MPF 8月',
  calculateRenewalRisk({ ...base, monthlySalary: 35000, mpfMonths: 8 } as AssessmentInput).level === 'green',
)
assert(
  '黄灯: 25000 HKD',
  calculateRenewalRisk({ ...base, monthlySalary: 25000, mpfMonths: 8 } as AssessmentInput).level === 'yellow',
)
assert(
  '黄灯: MPF 4月',
  calculateRenewalRisk({ ...base, monthlySalary: 35000, mpfMonths: 4 } as AssessmentInput).level === 'yellow',
)
assert(
  '红灯: 15000 HKD',
  calculateRenewalRisk({ ...base, monthlySalary: 15000, mpfMonths: 8 } as AssessmentInput).level === 'red',
)
assert(
  '红灯: 待业',
  calculateRenewalRisk({ ...base, employmentStatus: 'unemployed', monthlySalary: 50000, mpfMonths: 12 } as AssessmentInput).level === 'red',
)
assert(
  '红灯: MPF 2月',
  calculateRenewalRisk({ ...base, monthlySalary: 35000, mpfMonths: 2 } as AssessmentInput).level === 'red',
)

console.log('\n=== 2. 表单校验 ===')
assert('有效表单无错误', !hasFormErrors(validateAssessmentForm({ ...base, monthlySalary: 30000, mpfMonths: 6 } as AssessmentInput)))
assert('负薪拦截', Boolean(validateAssessmentForm({ ...base, monthlySalary: -1000, mpfMonths: 6 } as AssessmentInput).monthlySalary))
assert('空表单有错误', hasFormErrors(validateAssessmentForm({})))

console.log(`\n算法/校验: ${passed} 通过, ${failed} 失败\n`)
process.exit(failed > 0 ? 1 : 0)
