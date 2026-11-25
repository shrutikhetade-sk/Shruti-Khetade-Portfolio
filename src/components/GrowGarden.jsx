import { useCallback, useEffect, useRef, useState } from 'react'
import { Art } from './Art'
import WateringCan, { SPOUT } from './WateringCan'

// "Grow your own flowers": tiny painted plants that visitors water with a watering can.
// Drag the can, tap it, tap a plant, or use the keyboard (arrows + Enter/Space).

const PLANTS = [
  { name: 'orange-stem', h: 175, label: 'orange flower' },
  { name: 'tulip-pink', h: 125, label: 'pink tulip' },
  { name: 'blue-stem', h: 185, label: 'blue flower' },
  { name: 'stem-dark', h: 150, label: 'leafy stem' },
  { name: 'orange-stem', h: 150, label: 'orange flower', flip: true },
  { name: 'tulip-pink', h: 135, label: 'pink tulip', flip: true },
  { name: 'blue-stem', h: 165, label: 'blue flower', flip: true },
  { name: 'grass-tuft', h: 62, label: 'grass' },
  { name: 'stem-long', h: 165, label: 'leafy stem' },
]
const STAGES = [0.16, 0.36, 0.58, 0.8, 1] // stage 0 = tiny sprout, 4 = full bloom
const MAX = STAGES.length - 1
const CAN_W = 140
const CAN_H = (CAN_W * SPOUT.h) / SPOUT.w
const SPOUT_X = (SPOUT.x / SPOUT.w) * CAN_W // spout tip offset from the can's left edge
const POUR_MS = 950

const reduceMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export default function GrowGarden() {
  const [count, setCount] = useState(PLANTS.length)
  const [growth, setGrowth] = useState(() => PLANTS.map(() => 0))
  const [target, setTarget] = useState(0)
  const [pouring, setPouring] = useState(false)
  const [dragX, setDragX] = useState(null) // spout x while dragging
  const [width, setWidth] = useState(0)
  const [height, setHeight] = useState(360)
  const [message, setMessage] = useState('')
  const box = useRef(null)
  const drag = useRef(null)
  const pourTimer = useRef(null)
  const tick = useRef(null)

  // fewer plants on small screens
  useEffect(() => {
    const el = box.current
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width
      setWidth(w)
      setHeight(e.contentRect.height)
      setCount(w < 520 ? 5 : w < 860 ? 7 : PLANTS.length)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const plants = PLANTS.slice(0, count)
  const PAD = SPOUT_X - 12 // keep the whole can on screen above the first plant
  const plantX = (i) => PAD + ((i + 0.5) / count) * (width - PAD)
  const spoutX = dragX ?? plantX(Math.min(target, count - 1))
  const canLeft = Math.max(0, Math.min(width - CAN_W + 16, spoutX - SPOUT_X))
  const allGrown = plants.every((_, i) => growth[i] >= MAX)

  const grow = useCallback((i) => {
    setGrowth((g) => {
      if (g[i] >= MAX) return g
      const next = [...g]
      next[i] += 1
      const p = PLANTS[i]
      const all = next.slice(0, count).every((v) => v >= MAX)
      setMessage(all ? 'Your whole garden is in full bloom. Thank you for visiting!' : next[i] >= MAX ? `The ${p.label} is in full bloom!` : `Watered the ${p.label}. It's growing (${next[i]} of ${MAX}).`)
      return next
    })
  }, [count])

  // pour once on plant i (glide there first)
  const pourOn = useCallback(
    (i) => {
      if (pourTimer.current) return
      setTarget(i)
      setPouring(true)
      pourTimer.current = setTimeout(() => {
        grow(i)
        setPouring(false)
        pourTimer.current = null
      }, reduceMotion() ? 50 : POUR_MS)
    },
    [grow],
  )

  // tap the can: water the current plant, or move on to the next thirsty one
  const tapCan = () => {
    let i = Math.min(target, count - 1)
    if (growth[i] >= MAX) {
      const thirsty = plants.map((_, k) => k).filter((k) => growth[k] < MAX)
      if (!thirsty.length) return
      i = thirsty.sort((a, b) => Math.abs(a - i) - Math.abs(b - i))[0]
    }
    pourOn(i)
  }

  // drag the can across the garden; whatever is under the spout gets watered
  const nearest = (x) => Math.max(0, Math.min(count - 1, Math.round(((x - PAD) / (width - PAD)) * count - 0.5)))
  const onPointerDown = (e) => {
    if (e.button !== 0) return
    const rect = box.current.getBoundingClientRect()
    drag.current = { startX: e.clientX, moved: false, offset: e.clientX - rect.left - spoutX, rect }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d) return
    if (!d.moved && Math.abs(e.clientX - d.startX) < 6) return
    if (!d.moved) {
      d.moved = true
      setPouring(true)
      tick.current = setInterval(() => {
        const sx = drag.current?.x
        if (sx == null) return
        const i = nearest(sx)
        if (Math.abs(plantX(i) - sx) < Math.max(36, (width - PAD) / count / 2.5)) grow(i)
      }, 700)
    }
    const x = Math.max(SPOUT_X - 20, Math.min(d.rect.width - 10, e.clientX - d.rect.left - d.offset))
    d.x = x
    setDragX(x)
  }
  const endDrag = () => {
    const d = drag.current
    drag.current = null
    clearInterval(tick.current)
    if (!d) return
    if (d.moved) {
      setPouring(false)
      setTarget(nearest(d.x ?? spoutX))
      setDragX(null)
    } else tapCan()
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      const i = Math.max(0, Math.min(count - 1, Math.min(target, count - 1) + (e.key === 'ArrowRight' ? 1 : -1)))
      setTarget(i)
      setMessage(`Watering can is over the ${PLANTS[i].label}.`)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      tapCan()
    }
  }

  useEffect(() => () => { clearTimeout(pourTimer.current); clearInterval(tick.current) }, [])

  const replant = () => {
    setGrowth(PLANTS.map(() => 0))
    setTarget(0)
    setMessage('Replanted. Grow them again!')
  }

  const pourIndex = dragX != null ? nearest(dragX) : Math.min(target, count - 1)
  const dropTop = 60 + CAN_H * (SPOUT.y / SPOUT.h) + 14
  const plantTop = (i) => height - PLANTS[i].h * STAGES[growth[i]]

  return (
    <div className="grow" ref={box}>
      <div
        className={`grow__can ${pouring ? 'is-pouring' : ''} ${dragX != null ? 'is-dragging' : ''}`}
        style={{ left: canLeft, width: CAN_W }}
      >
        {allGrown ? (
          <div className="grow__tip grow__tip--done" id="grow-tip">
            <strong>Your garden is in full bloom!</strong>
            <span>Thank you for visiting.</span>
            <button type="button" className="grow__replant" onClick={replant}>Replant</button>
          </div>
        ) : (
          <p className="grow__tip" id="grow-tip">
            <strong>Grow your own flowers</strong>
            <span>Drag or tap the can to water</span>
          </p>
        )}
        <button
          type="button"
          className="grow__can-btn"
          aria-label="Watering can. Press Enter to water the plant below it; use the left and right arrow keys to move between plants."
          aria-describedby="grow-tip"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={onKeyDown}
          onClick={(e) => e.detail === 0 && tapCan()}
        >
          <WateringCan className="grow__can-art" />
        </button>
      </div>

      {pouring && (
        <div className="grow__drops" style={{ left: spoutX, top: dropTop, '--fall': `${Math.max(40, plantTop(pourIndex) - dropTop)}px` }} aria-hidden="true">
          {Array.from({ length: 9 }, (_, k) => (
            <span key={k} style={{ '--k': k, '--x': `${((k * 37) % 21) - 10}px` }} />
          ))}
        </div>
      )}

      <ul className="grow__bed">
        {plants.map((p, i) => (
          <li key={i} className="grow__slot" style={{ left: plantX(i) }}>
            <button
              type="button"
              tabIndex={-1}
              className="grow__plant"
              onClick={() => pourOn(i)}
              aria-label={`Water the ${p.label}`}
            >
              <Art
                name={p.name}
                h={p.h}
                className={`grow__art ${p.flip ? 'flip' : ''} ${growth[i] >= MAX ? 'is-bloomed' : ''}`}
                style={{ transform: `scale(${STAGES[growth[i]]})` }}
              />
            </button>
          </li>
        ))}
      </ul>

      <p className="sr-only" aria-live="polite">{message}</p>
    </div>
  )
}
