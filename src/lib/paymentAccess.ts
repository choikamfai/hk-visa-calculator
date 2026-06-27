export const PAID_STORAGE_KEY = 'hk_visa_guide_paid'

export function markGuideAsPaid(): void {
  try {
    localStorage.setItem(PAID_STORAGE_KEY, 'true')
  } catch {
    // private mode / quota — fail silently
  }
}

export function hasPaidForGuide(): boolean {
  try {
    return localStorage.getItem(PAID_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}
