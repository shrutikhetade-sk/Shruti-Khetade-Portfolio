import { useId } from 'react'

// A watering can painted in the same soft watercolor style as Shruti's flowers:
// layered blue washes, wobbly brush edges, a darker pooled rim, and one of her
// orange flowers on the side. The spout tip sits at (150, 40) in the viewBox.
export const SPOUT = { x: 150, y: 40, w: 170, h: 130 }

export default function WateringCan({ className = '' }) {
  const id = useId().replace(/:/g, '')
  const BASE = import.meta.env.BASE_URL
  return (
    <svg viewBox="0 0 170 130" className={className} aria-hidden="true" focusable="false">
      <defs>
        <filter id={`wc${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="0.6" />
        </filter>
        <radialGradient id={`body${id}`} cx="38%" cy="35%" r="75%">
          <stop offset="0" stopColor="#A9D2F5" />
          <stop offset="0.45" stopColor="#6FAAE6" />
          <stop offset="1" stopColor="#3E7FCB" />
        </radialGradient>
        <linearGradient id={`spout${id}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#4A8AD3" />
          <stop offset="1" stopColor="#7DB6EC" />
        </linearGradient>
      </defs>
      <g filter={`url(#wc${id})`}>
        {/* handle */}
        <path d="M40 46 C42 14, 92 10, 100 44" fill="none" stroke="#3E7FCB" strokeWidth="9" strokeLinecap="round" />
        <path d="M44 44 C47 20, 88 17, 96 42" fill="none" stroke="#8FC1EF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        {/* spout */}
        <path d="M100 92 L141 44 L149 51 L108 103 Z" fill={`url(#spout${id})`} />
        {/* rose (sprinkler head) */}
        <ellipse cx="149" cy="42" rx="9" ry="14" transform="rotate(42 149 42)" fill="#3570BD" />
        <ellipse cx="151" cy="40" rx="5" ry="9" transform="rotate(42 151 40)" fill="#5C9BE0" />
        {/* body */}
        <path d="M28 50 Q28 41 38 41 L98 41 Q108 41 108 51 L103 110 Q102 118 92 118 L44 118 Q34 118 33 110 Z" fill={`url(#body${id})`} />
        {/* pooled darker rim, like a watercolor edge */}
        <path d="M28 50 Q28 41 38 41 L98 41 Q108 41 108 51 L103 110 Q102 118 92 118 L44 118 Q34 118 33 110 Z" fill="none" stroke="#2F6DB8" strokeWidth="2.2" opacity="0.55" />
        {/* top rim and band */}
        <rect x="26" y="38" width="84" height="8" rx="4" fill="#3570BD" />
        <path d="M33 98 Q68 104 104 98" fill="none" stroke="#2F6DB8" strokeWidth="3" opacity="0.45" />
        {/* soft highlight */}
        <path d="M40 56 Q42 80 44 104" fill="none" stroke="#D6EBFC" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
      </g>
      {/* one of Shruti's own orange flowers painted on the side */}
      <image href={`${BASE}art/orange-3.webp`} x="58" y="56" width="34" height="34" />
    </svg>
  )
}
