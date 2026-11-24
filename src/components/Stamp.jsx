import { useId } from 'react'
import ProjectIcon from './ProjectIcon'

/**
 * Circular park stamp: case-study name curved along the top, date along the
 * bottom, and the project's icon in the middle. Used on cards now and in the
 * Park Mode passport later.
 */
export default function Stamp({ name, date, icon, color = 'plum', size = 120, tilt = -8, faded = false }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={`stamp stamp--${color} ${faded ? 'stamp--faded' : ''}`}
      style={{ transform: `rotate(${tilt}deg)` }}
      role="img"
      aria-label={`${name} stamp, ${date}`}
    >
      <defs>
        <path id={`top${id}`} d="M 24 60 A 36 36 0 0 1 96 60" />
        <path id={`bot${id}`} d="M 16 60 A 44 44 0 0 0 104 60" />
      </defs>
      <circle cx="60" cy="60" r="56" className="stamp__fill" />
      <circle cx="60" cy="60" r="56" className="stamp__ring" strokeWidth="3" />
      <circle cx="60" cy="60" r="49" className="stamp__ring" strokeWidth="1.2" strokeDasharray="2 3" />
      <circle cx="60" cy="60" r="27" className="stamp__ring" strokeWidth="1.5" />
      <text className="stamp__text">
        <textPath href={`#top${id}`} startOffset="50%" textAnchor="middle">
          {name.toUpperCase()}
        </textPath>
      </text>
      <text className="stamp__text stamp__text--small">
        <textPath href={`#bot${id}`} startOffset="50%" textAnchor="middle">
          ★ {date.toUpperCase()} ★
        </textPath>
      </text>
      <g transform="translate(44 44)" className="stamp__icon">
        <ProjectIcon name={icon} size={32} strokeWidth={1.5} />
      </g>
    </svg>
  )
}
