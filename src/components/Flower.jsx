import { useId, useState } from 'react'

const PETAL = 'M0,0 C16,-14 24,-46 0,-78 C-24,-46 -16,-14 0,0Z'
const ROUND_PETAL = 'M0,0 C22,-10 26,-44 0,-56 C-26,-44 -22,-10 0,0Z'

const COLORS = {
  plum: 'var(--plum-500)',
  green: 'var(--green-500)',
  coral: 'var(--coral-500)',
  sky: 'var(--sky-500)',
  yellow: 'var(--yellow-500)',
  plumLight: 'var(--plum-200)',
  greenLight: 'var(--green-200)',
}

/**
 * A geometric flower: a center circle (photo or initials) with two rings of
 * teardrop petals. `outer`/`inner` are lists of palette keys, cycled per petal.
 */
export default function Flower({
  size = 200,
  petals = 8,
  outer = ['plum', 'coral'],
  inner = ['green', 'yellow'],
  center = 'yellow',
  photo = null,
  initials = null,
  label,
  bloom = true,
  spin = false,
  className = '',
}) {
  const id = useId().replace(/:/g, '')
  const [photoOk, setPhotoOk] = useState(Boolean(photo))
  const step = 360 / petals
  const centerR = photo || initials ? 34 : 20

  return (
    <svg
      viewBox="-100 -100 200 200"
      width={size}
      height={size}
      className={`flower ${bloom ? 'flower--bloom' : ''} ${spin ? 'flower--spin' : ''} ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {label && <title>{label}</title>}
      <g className="flower__ring flower__ring--outer">
        {Array.from({ length: petals }, (_, i) => (
          <path
            key={`o${i}`}
            d={PETAL}
            transform={`rotate(${i * step}) scale(1.18)`}
            fill={COLORS[outer[i % outer.length]]}
            style={{ '--i': i }}
            className="flower__petal"
          />
        ))}
      </g>
      <g className="flower__ring flower__ring--inner">
        {Array.from({ length: petals }, (_, i) => (
          <path
            key={`n${i}`}
            d={ROUND_PETAL}
            transform={`rotate(${i * step + step / 2}) scale(1.05)`}
            fill={COLORS[inner[i % inner.length]]}
            style={{ '--i': i + petals }}
            className="flower__petal"
          />
        ))}
      </g>
      <circle r={centerR + 5} fill="var(--cream)" />
      <circle r={centerR} fill={COLORS[center]} />
      {photo && photoOk && (
        <>
          <clipPath id={`c${id}`}>
            <circle r={centerR} />
          </clipPath>
          <image
            href={photo}
            x={-centerR}
            y={-centerR}
            width={centerR * 2}
            height={centerR * 2}
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#c${id})`}
            onError={() => setPhotoOk(false)}
          />
        </>
      )}
      {(!photo || !photoOk) && initials && (
        <text
          textAnchor="middle"
          dominantBaseline="central"
          className="flower__initials"
          fill="var(--plum-900)"
        >
          {initials}
        </text>
      )}
    </svg>
  )
}
