// Shruti's own painted flowers and plants (cut out from her artwork, in /public/art).
import { useState } from 'react'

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
const BOUQUET = [
  ['magenta-star', 83, 1, 13, -12], ['petal-orange-1', 74, -2, 4.2, 10], ['petal-blue-2', 95, 24, 4.6, -20],
  ['bud-dark', 47, -7, 6, 8], ['petal-yellow-5', 39, -5, 3.4], ['petal-pink-2', 14, -7, 4.2, 15],
  ['petal-purple-1', 2, 39, 4, -8], ['orange-1', 89, 93, 10, 18], ['blue-bud', 72, 87, 7.5, -6],
  ['petal-magenta-5', 63, 93, 3.6], ['petal-yellow-1', 97, 96, 3.6, 20], ['petal-blue-5', 26, 97, 3.2],
  ['petal-orange-2', 4, 94, 4.4, -18], ['pink-flower', 99, 52, 6.5, 10],
]

export function NameBouquet() {
  return (
    <div className="bouquet" aria-hidden="true">
      {BOUQUET.map(([name, left, top, w, rot = 0], i) => (
        <Art key={i} name={name} className="bouquet__item" loading="eager"
          style={{ left: `${left}%`, top: `${top}%`, width: `${w}%`, rotate: `${rot}deg`, '--d': `${300 + i * 60}ms` }} />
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
