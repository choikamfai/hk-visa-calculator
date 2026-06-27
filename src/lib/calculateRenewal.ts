import type {
  AssessmentInput,
  AssessmentResult,
  FormErrors,
  RiskLevel,
} from '../types/assessment'

const MESSAGES: Record<RiskLevel, string> = {
  green:
    '您的薪资已达到/超过香港行业中位数，且有稳定的强积金记录，续签非常安全。请继续保持。',
  yellow:
    '您的申请存在一定风险。薪资处于入境处审核的灰色地带，或在港记录不够长，极易收到入境处要求解释的补件信 (LOQ)。',
  red: '高度风险！您的条件目前未达到入境处对「对香港有经济贡献」的基本要求，大概率将被拒签。',
}

const LABELS: Record<RiskLevel, string> = {
  green: '续签非常安全',
  yellow: '需重点优化',
  red: '危险预警',
}

function computeSafetyScore(input: AssessmentInput, level: RiskLevel): number {
  const { monthlySalary, mpfMonths, employmentStatus } = input

  let score = 0

  if (employmentStatus === 'full-time') score += 25
  else if (employmentStatus === 'self-employed') score += 18
  else if (employmentStatus === 'commuter') score += 12
  else score += 0

  if (monthlySalary >= 40000) score += 35
  else if (monthlySalary >= 30000) score += 28
  else if (monthlySalary >= 25000) score += 20
  else if (monthlySalary >= 20000) score += 12
  else score += 5

  if (mpfMonths >= 12) score += 25
  else if (mpfMonths >= 6) score += 20
  else if (mpfMonths >= 3) score += 10
  else score += 0

  score += 15

  if (level === 'red') score = Math.min(score, 35)
  else if (level === 'yellow') score = Math.min(Math.max(score, 36), 69)
  else score = Math.max(score, 70)

  return Math.min(100, Math.max(0, score))
}

/**
 * 核心续签风险测算逻辑
 * 优先级：红灯 > 绿灯 > 黄灯
 */
export function calculateRenewalRisk(input: AssessmentInput): AssessmentResult {
  const { monthlySalary, employmentStatus, mpfMonths } = input

  const isRed =
    employmentStatus === 'unemployed' ||
    monthlySalary < 20000 ||
    mpfMonths < 3

  if (isRed) {
    return {
      level: 'red',
      message: MESSAGES.red,
      label: LABELS.red,
      safetyScore: computeSafetyScore(input, 'red'),
    }
  }

  const isGreen = monthlySalary >= 30000 && mpfMonths >= 6

  if (isGreen) {
    return {
      level: 'green',
      message: MESSAGES.green,
      label: LABELS.green,
      safetyScore: computeSafetyScore(input, 'green'),
    }
  }

  const isYellow =
    (monthlySalary >= 20000 && monthlySalary < 30000) ||
    (mpfMonths >= 3 && mpfMonths <= 5)

  if (isYellow) {
    return {
      level: 'yellow',
      message: MESSAGES.yellow,
      label: LABELS.yellow,
      safetyScore: computeSafetyScore(input, 'yellow'),
    }
  }

  return {
    level: 'yellow',
    message: MESSAGES.yellow,
    label: LABELS.yellow,
    safetyScore: computeSafetyScore(input, 'yellow'),
  }
}

export function validateAssessmentForm(
  input: Partial<AssessmentInput>,
): FormErrors {
  const errors: FormErrors = {}

  if (!input.visaType) {
    errors.visaType = '请选择签证类型'
  }

  if (!input.employmentStatus) {
    errors.employmentStatus = '请选择当前状态'
  }

  if (
    input.monthlySalary === undefined ||
    input.monthlySalary === null ||
    Number.isNaN(input.monthlySalary)
  ) {
    errors.monthlySalary = '请输入当前月薪'
  } else if (input.monthlySalary < 0) {
    errors.monthlySalary = '月薪不能为负数'
  } else if (input.monthlySalary > 1000000) {
    errors.monthlySalary = '请输入合理的月薪金额'
  }

  if (!input.industry) {
    errors.industry = '请选择所属行业'
  }

  if (input.mpfMonths === undefined || input.mpfMonths === null) {
    errors.mpfMonths = '请设置 MPF 缴纳月数'
  } else if (input.mpfMonths < 0 || input.mpfMonths > 24) {
    errors.mpfMonths = 'MPF 月数须在 0–24 个月之间'
  }

  return errors
}

export function hasFormErrors(errors: FormErrors): boolean {
  return Object.keys(errors).length > 0
}
