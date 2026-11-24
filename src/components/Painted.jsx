// Hand-painted acrylic style, based on Shruti's painted mug: thick heart-shaped
// petals with streaky brushstrokes, dark or sky-blue centers, fern-like stems and
// scattered paint dabs. A shared SVG filter (PaintDefs) roughens the edges.
import { useId, useState } from 'react'

/* deterministic random so every render paints the same picture */
function rng(seed) {
  let t = seed * 9301 + 49297
  return () => {
    t |= 0
    t = (t + 0x6d2b79f5) | 0
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

// base colour + streak colours for each paint "tube"
export const PAINTS = {
  coral: { base: '#EE6352', streaks: ['#F48A5C', '#DBD56E', '#F7A76A', '#D24E3F'], center: '#3B1E35' },
  sunset: { base: '#F28A55', streaks: ['#DBD56E', '#EE6352', '#F7B96B', '#E9C85A'], center: '#3B1E35' },
  plum: { base: '#9C528B', streaks: ['#B873A8', '#7A3D6C', '#C987B9', '#5E2E54'], center: '#66C7F4' },
  sky: { base: '#66C7F4', streaks: ['#9ADBF8', '#3FA9DA', '#C3EBFC', '#9C528B'], center: '#3B1E35' },
  yellow: { base: '#DBD56E', streaks: ['#EEE89A', '#F2A34E', '#C9C14F', '#F7F1B0'], center: '#3B1E35' },
}

const PETAL =
  'M0,0 C-12,-8 -30,-26 -28,-48 C-27,-64 -12,-70 -2,-60 L0,-58 L2,-60 C12,-70 27,-64 28,-48 C30,-26 12,-8 0,0Z'

/** One-time SVG defs: the "paint" filter that roughens edges. Render once per page. */
export function PaintDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="petal-clip"><path d={PETAL} /></clipPath>
        <filter id="paint" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="paint-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  )
}

/** Brushstroke petals as a <g>, centred on 0,0 (use inside an <svg>). */
export function PetalRing({ paint = 'coral', petals = 5, scale = 1, seed = 1, rotate = 0 }) {
  const p = PAINTS[paint]
  const r = rng(seed)
  return (
    <g filter="url(#paint)" transform={`rotate(${rotate}) scale(${scale})`}>
      {Array.from({ length: petals }, (_, i) => {
        const ang = (i * 360) / petals + (r() - 0.5) * 14
        const s = 0.9 + r() * 0.2
        return (
          <g key={i} transform={`rotate(${ang}) scale(${s})`} className="petal" style={{ '--i': i }}>
            <path d={PETAL} fill={p.base} />
            <g clipPath="url(#petal-clip)">
              {Array.from({ length: 6 }, (_, k) => {
                const x0 = (k - 2.5) * 3
                const x1 = (k - 2.5) * 10 + (r() - 0.5) * 6
                const y1 = -52 - r() * 14
                return (
                  <path
                    key={k}
                    d={`M${x0},-2 C${x0 + (x1 - x0) * 0.2},${y1 * 0.4} ${x1 * 0.9},${y1 * 0.75} ${x1},${y1}`}
                    stroke={p.streaks[(k + i) % p.streaks.length]}
                    strokeWidth={6 + r() * 6}
                    strokeLinecap="round"
                    fill="none"
                    opacity={0.35 + r() * 0.35}
                  />
                )
              })}
            </g>
          </g>
        )
      })}
    </g>
  )
}

/** Painted dark (or sky) blob centre. */
export function PaintCenter({ paint = 'coral', r = 11, seed = 2 }) {
  const c = PAINTS[paint].center
  const rand = rng(seed)
  const blobs = Array.from({ length: 5 }, () => [(rand() - 0.5) * r * 0.9, (rand() - 0.5) * r * 0.9, r * (0.45 + rand() * 0.25)])
  return (
    <g filter="url(#paint-soft)">
      <circle r={r * 0.8} fill={c} />
      {blobs.map(([x, y, br], i) => <circle key={i} cx={x} cy={y} r={br} fill={c} />)}
    </g>
  )
}

/** A complete standalone painted flower. */
export function PaintedFlower({ size = 120, paint = 'coral', petals = 5, seed = 1, rotate = 0, className = '', style }) {
  return (
    <svg viewBox="-90 -90 180 180" width={size} height={size} className={`painted ${className}`} style={style} aria-hidden="true">
      <PetalRing paint={paint} petals={petals} seed={seed} rotate={rotate} scale={1.2} />
      <PaintCenter paint={paint} seed={seed + 3} r={paint === 'plum' ? 11 : 16} />
    </svg>
  )
}

/** The hero flower: painted petals around a round photo (or initials). */
export function PortraitFlower({ size = 320, photo = null, initials = 'SK', label }) {
  const id = useId().replace(/:/g, '')
  const [ok, setOk] = useState(Boolean(photo))
  const R = 44
  return (
    <svg viewBox="-100 -100 200 200" width={size} height={size} className="painted painted--portrait" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <g className="portrait__back"><PetalRing paint="plum" petals={5} seed={11} rotate={36} scale={1.55} /></g>
      <g className="portrait__front"><PetalRing paint="sunset" petals={5} seed={4} scale={1.32} /></g>
      <circle r={R + 6} fill="#DBD56E" filter="url(#paint-soft)" />
      <circle r={R} fill="#FFF8E6" />
      {photo && ok ? (
        <>
          <clipPath id={`p${id}`}><circle r={R} /></clipPath>
          <image href={photo} x={-R} y={-R} width={R * 2} height={R * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#p${id})`} onError={() => setOk(false)} />
        </>
      ) : (
        <text textAnchor="middle" dominantBaseline="central" className="portrait__initials">{initials}</text>
      )}
    </svg>
  )
}

/** Fern-like stem: a central stroke with short brush leaflets either side. */
export function Fern({ height = 260, seed = 1, lean = 0, className = '', style }) {
  const r = rng(seed)
  const greens = ['#A1C349', '#6E9A2A', '#4F6B17', '#8DB33A']
  const leaves = []
  const n = Math.round(height / 14)
  for (let i = 2; i < n; i++) {
    const t = i / n
    const y = height - t * height
    const x = lean * t * t * 30
    const len = 16 + (1 - t) * 10 + r() * 6
    for (const side of [-1, 1]) {
      leaves.push(
        <path
          key={`${i}${side}`}
          d={`M${x},${y} q${side * len * 0.5},${-len * 0.25} ${side * len},${-len * 0.75}`}
          stroke={greens[(i + (side > 0 ? 1 : 0)) % greens.length]}
          strokeWidth={4 + r() * 3}
          strokeLinecap="round"
          fill="none"
        />,
      )
    }
  }
  return (
    <svg viewBox={`-40 -10 80 ${height + 10}`} width={80} height={height + 10} className={`painted fern ${className}`} style={style} aria-hidden="true">
      <g filter="url(#paint)">
        <path d={`M0,${height} Q${lean * 8},${height / 2} ${lean * 30},0`} stroke="#4F6B17" strokeWidth="6" strokeLinecap="round" fill="none" />
        {leaves}
      </g>
    </svg>
  )
}

/** Broad leaf blade like the ones at the bottom of the mug. */
export function Blade({ height = 120, color = '#6E9A2A', tilt = 0, className = '', style }) {
  return (
    <svg viewBox={`-20 0 40 ${height}`} width={40} height={height} className={`painted ${className}`} style={{ transform: `rotate(${tilt}deg)`, transformOrigin: 'bottom center', ...style }} aria-hidden="true">
      <g filter="url(#paint)">
        <path d={`M0,${height} C-14,${height * 0.6} -10,${height * 0.2} 0,0 C10,${height * 0.2} 14,${height * 0.6} 0,${height}Z`} fill={color} />
        <path d={`M0,${height} C-3,${height * 0.5} -2,${height * 0.2} 0,4`} stroke="#A1C349" strokeWidth="3" fill="none" opacity="0.7" />
      </g>
    </svg>
  )
}

/** Scattered paint dabs and dots. Positions are % of the parent. */
export function Dabs({ items, className = '' }) {
  return (
    <div className={`dabs ${className}`} aria-hidden="true">
      {items.map(([x, y, s, color, kind], i) => (
        <svg key={i} viewBox="-12 -12 24 24" width={s} height={s} style={{ left: `${x}%`, top: `${y}%` }}>
          <g filter="url(#paint-soft)">
            {kind === 'dab' ? (
              <path d="M-9,-6 C-4,-11 6,-10 9,-4 C11,2 6,9 -1,9 C-8,9 -11,0 -9,-6Z" fill={color} />
            ) : (
              <circle r="7" fill={color} />
            )}
          </g>
        </svg>
      ))}
    </div>
  )
}

/** A strip of garden growing from the bottom edge of a section, like the mug's base. */
export function GardenBorder({ variant = 1, className = '' }) {
  const plants = variant === 1
    ? [
        ['fern', 2, 200, 0.3], ['flower', 7, 'coral', 130, 120], ['blade', 12, 110, -12], ['flower', 17, 'plum', 105, 70],
        ['fern', 22, 240, -0.2], ['flower', 29, 'sunset', 140, 130], ['blade', 35, 90, 10], ['flower', 40, 'plum', 95, 100],
        ['fern', 47, 210, 0.4], ['flower', 53, 'sunset', 125, 60], ['blade', 58, 120, -8], ['flower', 64, 'coral', 140, 125],
        ['fern', 71, 230, -0.3], ['flower', 77, 'plum', 110, 90], ['blade', 82, 100, 14], ['flower', 88, 'sunset', 130, 130],
        ['fern', 95, 210, 0.2],
      ]
    : [
        ['blade', 3, 100, -10], ['flower', 8, 'plum', 110, 90], ['fern', 15, 220, 0.3], ['flower', 22, 'sunset', 130, 120],
        ['blade', 29, 90, 8], ['flower', 35, 'coral', 105, 60], ['fern', 60, 260, -0.3], ['flower', 67, 'sunset', 135, 130],
        ['blade', 73, 110, -12], ['flower', 79, 'plum', 100, 80], ['fern', 86, 230, 0.2], ['flower', 93, 'coral', 120, 110],
      ]
  return (
    <div className={`garden ${className}`} aria-hidden="true">
      {plants.map((pl, i) => {
        const [kind, x] = pl
        if (kind === 'fern') return <Fern key={i} height={pl[2]} lean={pl[3]} seed={i + variant * 10} style={{ left: `${x}%` }} className="garden__item" />
        if (kind === 'blade') return <Blade key={i} height={pl[2]} tilt={pl[3]} style={{ left: `${x}%` }} className="garden__item" color={i % 2 ? '#6E9A2A' : '#4F6B17'} />
        // flower on a stem
        const [, , paint, size, stem] = pl
        return (
          <div key={i} className="garden__item garden__flower" style={{ left: `${x}%`, height: stem + size / 2 }}>
            <PaintedFlower size={size} paint={paint} seed={i * 3 + variant} rotate={i * 17} className="garden__bloom" />
            <svg viewBox={`-6 0 12 ${stem}`} width="12" height={stem} className="garden__stem" aria-hidden="true">
              <path d={`M0,${stem} C-3,${stem * 0.6} 3,${stem * 0.3} 0,0`} stroke="#6E9A2A" strokeWidth="5" fill="none" strokeLinecap="round" filter="url(#paint)" />
            </svg>
          </div>
        )
      })}
    </div>
  )
}

/** Faint painted flowers fixed behind every page, kept to the edges so content stays in focus. */
export function SiteBackdrop() {
  const flowers = [
    ['plum', 140, '-60px', '12%', -20], ['sunset', 170, '-90px', '50%', 15], ['coral', 110, '-30px', '80%', 40],
    ['sunset', 150, 'calc(100% - 90px)', '8%', 10], ['plum', 120, 'calc(100% - 60px)', '42%', -30], ['coral', 160, 'calc(100% - 100px)', '72%', 25],
  ]
  return (
    <div className="backdrop" aria-hidden="true">
      {flowers.map(([paint, size, left, top, rot], i) => (
        <PaintedFlower key={i} paint={paint} size={size} seed={60 + i} rotate={rot} className="backdrop__item" style={{ left, top }} />
      ))}
      <Fern height={320} seed={71} lean={0.3} className="backdrop__item backdrop__fern" style={{ left: '-20px', bottom: '-20px' }} />
      <Fern height={280} seed={72} lean={-0.3} className="backdrop__item backdrop__fern" style={{ right: '-20px', bottom: '-20px' }} />
      <Dabs
        className="backdrop__dabs"
        items={[
          [1, 34, 26, '#C987B9', 'dab'], [2, 66, 18, '#EE6352', 'dot'], [3, 95, 20, '#DBD56E', 'dot'],
          [97, 26, 22, '#EE6352', 'dab'], [96, 60, 18, '#DBD56E', 'dot'], [97, 90, 24, '#9C528B', 'dab'],
        ]}
      />
    </div>
  )
}
