import { site } from './data/site'

// GoatCounter: privacy-friendly, no cookies, free for personal sites.
// Loaded only when site.goatcounter is set and only in production builds.
let ready = false

export function initAnalytics() {
  if (!site.goatcounter || import.meta.env.DEV || import.meta.env.VITE_PREVIEW) return
  window.goatcounter = { no_onload: true }
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://gc.zgo.at/count.js'
  s.dataset.goatcounter = `https://${site.goatcounter}.goatcounter.com/count`
  s.onload = () => {
    ready = true
    trackPage(location.pathname)
  }
  document.head.appendChild(s)
}

export function trackPage(path) {
  if (ready && window.goatcounter?.count) window.goatcounter.count({ path })
}

// Count clicks on things worth knowing about (resume downloads, Park Mode).
export function trackEvent(name) {
  if (ready && window.goatcounter?.count) window.goatcounter.count({ path: name, event: true })
}
