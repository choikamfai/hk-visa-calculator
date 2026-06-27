type GtagCommand = 'config' | 'event' | 'js' | 'set'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (command: GtagCommand, ...args: unknown[]) => void
  }
}

const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as
  | string
  | undefined

let initialized = false

export function initAnalytics(): void {
  if (initialized || !MEASUREMENT_ID || typeof window === 'undefined') return

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer ?? []
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args)
  }

  window.gtag('js', new Date())
  window.gtag('config', MEASUREMENT_ID, {
    send_page_view: true,
    anonymize_ip: true,
  })

  initialized = true
}

export function trackPageView(path?: string): void {
  if (!MEASUREMENT_ID || !window.gtag) return

  window.gtag('event', 'page_view', {
    page_path: path ?? window.location.pathname + window.location.search,
    page_title: document.title,
  })
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (!MEASUREMENT_ID || !window.gtag) return
  window.gtag('event', eventName, params)
}

export function isAnalyticsEnabled(): boolean {
  return Boolean(MEASUREMENT_ID)
}
