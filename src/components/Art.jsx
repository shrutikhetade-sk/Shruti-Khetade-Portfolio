// Shruti's own painted flowers and plants (cut out from her artwork, in /public/art).
import { useEffect, useRef, useState } from 'react'

const BASE = import.meta.env.BASE_URL

/** One painted element. Decorative, so hidden from screen readers. */
export function Art({ name, h, w, className = '', style, ...rest }) {
  return (
    <img
      src={`${BASE}art/${name}.webp`}
      alt=""
      aria-hidden="true"
      draggable="false"
      loading="lazy"
      decoding="async"
      className={`art ${className}`}
      style={{ height: h, width: w, ...style }}
      {...rest}
    />
  )
}

/** Hero portrait: the big magenta flower with the headshot (or initials) in the middle. */
export function PortraitFlower({ photo = null, initials = 'SK', label }) {
  const [ok, setOk] = useState(Boolean(photo))
  return (
    <div className="portrait" role={label ? 'img' : undefined} aria-label={label}>
      <Art name="plum-petals" className="portrait__petals" loading="eager" />
      <Art name="orange-1" className="portrait__accent portrait__accent--a" loading="eager" />
      <Art name="pink-flower" className="portrait__accent portrait__accent--b" loading="eager" />
      <div className="portrait__center">
        {photo && ok ? (
          <img src={photo} alt="" onError={() => setOk(false)} />
        ) : (
          <span aria-hidden="true">{initials}</span>
        )}
      </div>
    </div>
  )
}

/** Plants growing from the bottom edge of a section. [name, left %, height px, extra classes] */
const GARDENS = {
  1: [
    ['stem-long', 1, 230], ['orange-stem', 6, 250], ['grass-tuft', 12, 70], ['tulip-pink', 16, 170],
    ['stem-dark', 23, 220], ['blue-stem', 29, 260], ['grass-bush', 35, 40], ['orange-stem', 40, 210, 'flip'],
    ['stem-light', 47, 150], ['tulip-pink', 52, 150, 'flip'], ['grass-tuft', 58, 60], ['blue-stem', 63, 230],
    ['stem-long', 69, 240], ['orange-stem', 74, 240], ['blue-bud', 80, 70], ['stem-dark', 85, 210, 'flip'],
    ['tulip-pink', 89, 165], ['stem-light', 95, 170],
  ],
  2: [
    ['grass-tuft', 2, 60], ['blue-stem', 6, 220], ['stem-dark', 13, 200], ['tulip-pink', 19, 150],
    ['orange-stem', 26, 220, 'flip'], ['grass-bush', 33, 36], ['stem-long', 64, 220], ['orange-stem', 70, 230],
    ['blue-bud', 76, 64], ['tulip-pink', 81, 150, 'flip'], ['stem-light', 88, 160], ['blue-stem', 93, 230],
  ],
}

export function GardenBorder({ variant = 1, className = '' }) {
  return (
    <div className={`garden ${className}`} aria-hidden="true">
      {GARDENS[variant].map(([name, left, h, extra = ''], i) => (
        <Art key={i} name={name} h={h} className={`garden__item ${extra}`} style={{ left: `${left}%`, '--d': `${(i % 6) * 70}ms` }} />
      ))}
    </div>
  )
}

/** Loose flowers and petals scattered in a section. [name, left %, top %, width px, rotate deg] */
export function Scatter({ items, className = '' }) {
  return (
    <div className={`scatter ${className}`} aria-hidden="true">
      {items.map(([name, left, top, w, rot = 0], i) => (
        <Art key={i} name={name} w={w} className="scatter__item" style={{ left: `${left}%`, top: `${top}%`, rotate: `${rot}deg` }} />
      ))}
    </div>
  )
}

/** Small flowers and petals in many colours tucked around the hand-lettered name.
 *  Positions are % of the name's box: [name, left, top, width, rotate]. Kept clear of the letters. */
// spaced evenly around the letters by farthest-point sampling (never inside a letter or its loops)
const BOUQUET = [
  ['petal-orange-1', 104.8, -4.8, 3.0, -20],
  ['petal-pink-1', 62.3, -3.7, 4.8, -18],
  ['petal-purple-1', 0.5, 0.0, 5.0, -21],
  ['orange-3', 39.4, 3.1, 13.0, 15],
  ['orange-1', 84.8, 4.4, 13.0, -21],
  ['petal-blue-2', 99.0, 11.9, 5.0, 18],
  ['petal-yellow-5', 19.2, 12.2, 3.2, 11],
  ['petal-magenta-5', -2.3, 20.9, 5.0, -2],
  ['pink-flower', 96.5, 29.1, 13.0, -17],
  ['petal-orange-2', 42.9, 40.6, 5.0, -9],
  ['petal-blue-5', 21.9, 40.9, 5.0, -4],
  ['petal-pink-2', 67.9, 40.9, 5.0, 4],
  ['petal-yellow-1', 0.8, 41.7, 5.0, -24],
  ['petal-purple-2', 102.5, 56.1, 5.0, 6],
  ['petal-magenta-1', -2.5, 69.3, 5.0, -12],
  ['magenta-star', 96.3, 88.1, 13.0, 15],
  ['blue-bud', 70.3, 88.3, 13.0, -14],
  ['bud-dark', 18.9, 94.3, 13.0, -16],
  ['petal-orange-1', 48.7, 102.6, 3.2, 9],
  ['petal-pink-1', -3.8, 102.8, 3.0, -24],
]

export function NameBouquet({ delay = 0 }) {
  return (
    <div className="bouquet" aria-hidden="true">
      {BOUQUET.map(([name, left, top, w, rot = 0], i) => (
        <Sticker key={i} name={name} className="bouquet__item"
          style={{ left: `${left}%`, top: `${top}%`, width: `${w}%`, rotate: `${rot}deg`, '--d': `${delay + 300 + i * 60}ms` }} />
      ))}
    </div>
  )
}

/** Faint painted flowers fixed behind every page, kept to the edges. */
export function SiteBackdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <Art name="magenta-star" w={170} className="backdrop__item" style={{ left: -70, top: '10%', rotate: '-15deg' }} />
      <Art name="orange-2" w={150} className="backdrop__item" style={{ left: -60, top: '48%', rotate: '20deg' }} />
      <Art name="pink-flower" w={110} className="backdrop__item" style={{ left: -20, top: '78%' }} />
      <Art name="orange-4" w={160} className="backdrop__item" style={{ right: -70, top: '6%', rotate: '12deg' }} />
      <Art name="bud-plum" w={120} className="backdrop__item" style={{ right: -40, top: '40%', rotate: '-20deg' }} />
      <Art name="magenta-big" w={170} className="backdrop__item" style={{ right: -80, top: '70%' }} />
      <Art name="stem-long" h={330} className="backdrop__item backdrop__stem" style={{ left: 8, bottom: -30 }} />
      <Art name="stem-dark" h={300} className="backdrop__item backdrop__stem" style={{ right: 10, bottom: -30 }} />
      <Art name="petal-pink-2" w={36} className="backdrop__item backdrop__petal" style={{ left: 14, top: '34%' }} />
      <Art name="petal-pink-5" w={24} className="backdrop__item backdrop__petal" style={{ right: 24, top: '28%' }} />
      <Art name="petal-pink-1" w={30} className="backdrop__item backdrop__petal" style={{ right: 30, top: '62%' }} />
    </div>
  )
}

/** Petals and small flowers spread evenly over the open space of the landing screen.
 *  Measures the real layout, keeps clear of the name, photo, text, buttons and garden,
 *  and places each piece in the emptiest spot left (farthest-point sampling). */
const OPEN_PIECES = [
  'petal-pink-1', 'petal-blue-2', 'petal-yellow-5', 'petal-purple-1', 'orange-3', 'petal-orange-2',
  'petal-magenta-5', 'petal-blue-5', 'magenta-star', 'petal-yellow-1', 'petal-pink-2', 'petal-purple-2',
  'petal-orange-1', 'pink-flower', 'petal-magenta-1', 'petal-blue-1', 'petal-yellow-2', 'bud-dark',
  'petal-orange-5', 'petal-pink-1', 'petal-purple-5', 'orange-1', 'petal-blue-2', 'petal-magenta-2',
]
export function HeroScatter({ heroRef, delay = 0 }) {
  const [items, setItems] = useState([])
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const place = () => {
      const H = hero.getBoundingClientRect()
      if (H.width < 701) return setItems([]) // phones: the hero stacks, no open side space
      const pad = 18
      const box = (sel, extra = 0) => [...hero.querySelectorAll(sel)].map((el) => {
        const r = el.getBoundingClientRect()
        return [r.left - H.left - extra, r.top - H.top - extra, r.right - H.left + extra, r.bottom - H.top + extra]
      })
      const blocked = [
        ...box('.hero__name-wrap', 34), ...box('.bouquet__item', 6), ...box('.portrait', 10),
        ...box('.hero__copy > *', pad), ...box('.hero__garden', 0),
        // the can and its bubble travel above the watering zone: keep that whole area clear
        ...box('.hero__grow').map(([l, t, r, b]) => [l - 40, t - 190, H.width, b]),
      ]
      // the garden and its can live in the bottom band; keep everything above it
      const floor = Math.min(...box('.hero__garden').map((b) => b[1])) - 24
      const step = 16, pts = []
      for (let y = 22; y < floor; y += step)
        for (let x = 22; x < H.width - 22; x += step)
          if (!blocked.some(([l, t, r, b]) => x > l && x < r && y > t && y < b)) pts.push([x, y])
      if (!pts.length) return setItems([])
      const want = Math.max(4, Math.min(OPEN_PIECES.length, Math.round((pts.length * step * step) / 11000)))
      const dist = pts.map(([x, y]) => Math.min(...blocked.map(([l, t, r, b]) => Math.hypot(Math.max(l - x, 0, x - r), Math.max(t - y, 0, y - b))), x, y, H.width - x, floor - y))
      const chosen = [], near = pts.map(() => Infinity)
      for (let k = 0; k < want; k++) {
        let best = -1, bi = -1
        pts.forEach((p, i) => { const s = Math.min(near[i], 400) + Math.min(dist[i], 60) * 0.5; if (s > best) { best = s; bi = i } })
        if (bi < 0 || near[bi] < 62) break
        const [x, y] = pts[bi]
        chosen.push([x, y, dist[bi]])
        pts.forEach((p, i) => { near[i] = Math.min(near[i], Math.hypot(p[0] - x, p[1] - y)) })
      }
      setItems(chosen.map(([x, y, room], i) => {
        const name = OPEN_PIECES[i % OPEN_PIECES.length]
        const flower = !name.startsWith('petal-')
        const w = Math.max(16, Math.min(flower ? 46 : 26, room * 1.6))
        return { name, x, y, w, rot: ((i * 47) % 50) - 25 }
      }))
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(hero)
    return () => ro.disconnect()
  }, [heroRef])
  return (
    <div className="scatter hero__scatter" aria-hidden="true">
      {items.map((it, i) => (
        <Sticker key={`${it.name}${i}`} name={it.name} w={it.w} className="scatter__item"
          style={{ left: it.x, top: it.y, translate: '-50% -50%', rotate: `${it.rot}deg`, animationDelay: `${delay}ms` }} />
      ))}
    </div>
  )
}

/** A painted flower or petal that visitors can pick up and move like a sticker (mouse or touch).
 *  Purely decorative, so it stays hidden from screen readers. */
export function Sticker({ name, className = '', style, ...rest }) {
  const [off, setOff] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const start = useRef(null)
  const down = (e) => {
    if (e.button !== 0) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    start.current = { px: e.clientX, py: e.clientY, ox: off.x, oy: off.y }
    setDragging(true)
  }
  const move = (e) => {
    const st = start.current
    if (!st) return
    setOff({ x: st.ox + e.clientX - st.px, y: st.oy + e.clientY - st.py })
  }
  const up = () => { start.current = null; setDragging(false) }
  return (
    <Art
      name={name}
      loading="eager"
      className={`sticker ${dragging ? 'is-dragging' : ''} ${className}`}
      style={{ ...style, transform: `translate(${off.x}px, ${off.y}px)` }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      {...rest}
    />
  )
}
