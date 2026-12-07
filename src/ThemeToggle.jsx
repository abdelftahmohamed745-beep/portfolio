export default function ThemeToggle({ theme, toggle }) {
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      className="toggle"
      aria-label={dark ? 'شغّل الوضع النهاري' : 'شغّل الوضع الليلي'}
      aria-pressed={dark}
      title={dark ? 'شغّل الوضع النهاري' : 'شغّل الوضع الليلي'}
    >
      <svg viewBox="0 0 64 32" aria-hidden="true">
        <defs>
          <clipPath id="pillClip">
            <rect x="1" y="1" width="62" height="30" rx="15" />
          </clipPath>
        </defs>
        <g clipPath="url(#pillClip)">
          <rect className="sky" x="0" y="0" width="64" height="32" />
          <g className="stars">
            <circle cx="11" cy="9" r="0.9" />
            <circle cx="20" cy="20" r="0.8" />
            <circle cx="9" cy="22" r="0.7" />
            <circle cx="25" cy="8" r="0.7" />
          </g>
          <g className="cloud cloud-a">
            <path d="M3 24.5a2.7 2.7 0 0 1 2.7-2.7h1.9a3.5 3.5 0 0 1 6.6 0h1.9a2.7 2.7 0 0 1 0 5.4H5.7A2.7 2.7 0 0 1 3 24.5Z" />
          </g>
          <g className="cloud cloud-b">
            <path d="M36 27a2.1 2.1 0 0 1 2.1-2.1h1.5a2.9 2.9 0 0 1 5.5 0h1.5a2.1 2.1 0 0 1 0 4.2H38.1A2.1 2.1 0 0 1 36 27Z" />
          </g>
          <g className="sun-rays" stroke="currentColor">
            <line x1="18" y1="6.2" x2="18" y2="7.8" />
            <line x1="18" y1="24.2" x2="18" y2="25.8" />
            <line x1="8.2" y1="16" x2="9.8" y2="16" />
            <line x1="26.2" y1="16" x2="27.8" y2="16" />
            <line x1="11.1" y1="9.1" x2="12.2" y2="10.2" />
            <line x1="23.8" y1="21.8" x2="24.9" y2="22.9" />
            <line x1="24.9" y1="9.1" x2="23.8" y2="10.2" />
            <line x1="12.2" y1="21.8" x2="11.1" y2="22.9" />
          </g>
          <circle className="sun" cx="18" cy="16" r="5.1" />
          <path className="moon" d="M46 9.2a6.8 6.8 0 1 0 0 13.6 8.6 8.6 0 0 1 0-13.6Z" />
        </g>
        <rect className="ring" x="0.5" y="0.5" width="63" height="31" rx="15.5" fill="none" strokeWidth="1" />
      </svg>
    </button>
  )
}
