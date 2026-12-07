const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

export function Layers() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...base}>
      <path d="M12 3 3 7.5l9 4.5 9-4.5L12 3Z" />
      <path d="m3 12 9 4.5L21 12" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  )
}
export function Bag() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...base}>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  )
}
export function Cap() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...base}>
      <path d="M2 9 12 4l10 5-10 5L2 9Z" />
      <path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
    </svg>
  )
}
export function Globe() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.4 3.8 5.5 3.8 9S14.5 18.6 12 21c-2.5-2.4-3.8-5.5-3.8-9S9.5 5.4 12 3Z" />
    </svg>
  )
}
export function Chart() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...base}>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </svg>
  )
}
export function Phone() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...base}>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </svg>
  )
}
export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" {...base}>
      <path d="M14 5h5v5M19 5l-8 8" />
      <path d="M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" />
    </svg>
  )
}
export function ArrowDown() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" {...base}>
      <path d="M12 4v16M6 14l6 6 6-6" />
    </svg>
  )
}
export function Copy() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" {...base}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M15 5H6a2 2 0 0 0-2 2v9" />
    </svg>
  )
}
export function Check() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" {...base}>
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  )
}

export const iconMap = { layers: Layers, bag: Bag, cap: Cap, globe: Globe, chart: Chart, phone: Phone }
