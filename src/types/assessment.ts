export type VisaType = 'ttps-a' | 'ttps-bc' | 'qmas' | 'iang'

export type EmploymentStatus =
  | 'full-time'
  | 'self-employed'
  | 'commuter'
  | 'unemployed'

export type Industry =
  | 'finance'
  | 'it'
  | 'trade'
  | 'education-health'
  | 'other'

export type RiskLevel = 'green' | 'yellow' | 'red'

export interface AssessmentInput {
  visaType: VisaType
  employmentStatus: EmploymentStatus
  monthlySalary: number
  industry: Industry
  mpfMonths: number
}

export interface AssessmentResult {
  level: RiskLevel
  message: string
  safetyScore: number
  label: string
}

export interface FormErrors {
  visaType?: string
  employmentStatus?: string
  monthlySalary?: string
  industry?: string
  mpfMonths?: string
}
