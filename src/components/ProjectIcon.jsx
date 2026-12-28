// Simple line icons, one per case study (also used inside park stamps).
const paths = {
  museum: (
    <>
      <path d="M3 9.5 12 4l9 5.5" />
      <path d="M4 10h16" />
      <path d="M6 10v8M10 10v8M14 10v8M18 10v8" />
      <path d="M3 20h18" />
    </>
  ),
  bloom: (
    // water + algae bloom for harmful algal blooms (HAB)
    <>
      <path d="M12 3c3 4 5 6.5 5 9a5 5 0 0 1-10 0c0-2.5 2-5 5-9Z" />
      <path d="M2 19c2 0 2-1.5 4-1.5S8 19 10 19s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
      <circle cx="10.5" cy="12.5" r="1" />
      <circle cx="13.5" cy="10.5" r=".8" />
    </>
  ),
  beakers: (
    <>
      <path d="M8 3h4M9 3v6l-4.5 9A1.5 1.5 0 0 0 5.8 20h7.4a1.5 1.5 0 0 0 1.3-2L10.9 9V3" />
      <path d="M6.5 14h6" />
      <path d="M15 8h5M16 8v10a2 2 0 0 0 4 0V8" />
      <path d="M16 13h4" />
    </>
  ),
  controller: (
    <>
      <path d="M7 8h10a4 4 0 0 1 4 4.4l-.5 3.4a2.5 2.5 0 0 1-4.3 1.3L14.5 15h-5l-1.7 2.1a2.5 2.5 0 0 1-4.3-1.3L3 12.4A4 4 0 0 1 7 8Z" />
      <path d="M8 10.5v3M6.5 12h3" />
      <circle cx="15.5" cy="11" r=".6" />
      <circle cx="17" cy="13" r=".6" />
    </>
  ),
  tshirt: (
    <path d="M8.5 3.5 4 6l-2 4 3 1.5 1-1.5V21h12V10l1 1.5 3-1.5-2-4-4.5-2.5a3.5 3.5 0 0 1-7 0Z" />
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5.5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6l-7-3Z" />
      <rect x="9" y="10.5" width="6" height="5" rx="1" />
      <path d="M10.3 10.5V9a1.7 1.7 0 0 1 3.4 0v1.5" />
    </>
  ),
  snowflake: (
    <>
      <path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11" />
      <path d="M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5" />
      <path d="M3.5 10l3.4-.9-.9-3.4M20.5 14l-3.4.9.9 3.4M20.5 10l-3.4-.9.9-3.4M3.5 14l3.4.9-.9 3.4" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 8h18" />
      <path d="M7 17v-4M11 17v-6M15 17v-3M19 17v-5" />
    </>
  ),
}

export default function ProjectIcon({ name, size = 24, strokeWidth = 1.6, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  )
}
