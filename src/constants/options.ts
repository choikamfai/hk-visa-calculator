import type { EmploymentStatus, Industry, VisaType } from '../types/assessment'

export const VISA_OPTIONS: { value: VisaType; label: string }[] = [
  { value: 'ttps-a', label: '高才 A 类' },
  { value: 'ttps-bc', label: '高才 B/C 类' },
  { value: 'qmas', label: '优才' },
  { value: 'iang', label: 'IANG' },
]

export const EMPLOYMENT_OPTIONS: {
  value: EmploymentStatus
  label: string
  description: string
}[] = [
  {
    value: 'full-time',
    label: '在港全职受雇',
    description: '持有香港雇主合约',
  },
  {
    value: 'self-employed',
    label: '在港自雇/开公司',
    description: '独资或有限公司经营',
  },
  {
    value: 'commuter',
    label: '两地通勤/外派',
    description: '跨境工作或外派安排',
  },
  {
    value: 'unemployed',
    label: '目前待业',
    description: '暂无在港受雇记录',
  },
]

export const INDUSTRY_OPTIONS: { value: Industry; label: string }[] = [
  { value: 'finance', label: '金融' },
  { value: 'it', label: 'IT / 科技' },
  { value: 'trade', label: '贸易 / 物流' },
  { value: 'education-health', label: '教育 / 医疗' },
  { value: 'other', label: '其他' },
]
