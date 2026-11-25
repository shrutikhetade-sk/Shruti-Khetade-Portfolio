import { useCallback, useEffect, useRef, useState } from 'react'
import { Art } from './Art'
import WateringCan, { SPOUT } from './WateringCan'

// "Grow your own flowers": painted flowers that visitors water with a watering can.
// Each flower grows bud -> 3 petals -> full flower (images made from Shruti's own painting).
// Drag the can, tap it, tap a flower, or use the keyboard (arrows + Enter/Space).

const COLORS = ['orange', 'pink', 'blue', 'purple', 'orange', 'blue', 'pink', 'purple', 'orange']
const LABELS = { orange: 'orange flower', pink: 'pink flower', blue: 'blue flower', purple: 'purple flower' }
const HEIGHTS = [1, 0.86, 0.95, 0.8, 0.9, 1, 0.84, 0.92, 0.88] // a little variety in the bed
const STAGES = ['bud', 'three', 'full']
const STAGE_NAMES = ['a bud', 'three petals', 'a full flower']
const SCALE = [0.58, 0.8, 1] // the plant also gets taller as it grows
const MAX = STAGES.length - 1
const POUR_MS = 950

const reduceMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export default function GrowGarden() {
  const [size, setSize] = useState({ w: 0, h: 260 })
  const [count, setCount] = useState(COLORS.length)
  const [growth, setGrowth] = useState(() => COLORS.map(() => 0))
  const [target, setTarget] = useState(0)
  const [pouring, setPouring] = useState(false)
  const [dragX, setDragX] = useState(null) // spout x while dragging
  const [message, setMessage] = useState('')
  const box = useRef(null)
  const drag = useRef(null)
  const pourTimer = useRef(null)
  const tick = useRef(null)

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => {
      const { width: w, height: h } = e.contentRect
      setSize({ w, h })
      setCount(w < 520 ? 5 : w < 860 ? 7 : COLORS.length)
    })
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  // geometry, all derived from the garden's size
  const { w: width, h: height } = size
  const canW = Math.round(Math.min(130, Math.max(92, height * 0.44)))
  const canH = (canW * SPOUT.h) / SPOUT.w
  const spoutOff = (SPOUT.x / SPOUT.w) * canW
  const plantMax = Math.max(80, height - canH - 26) // full-flower height
  const PAD = spoutOff - 8
  const plantX = (i) => PAD + ((i + 0.5) / count) * (width - PAD)
  const nearest = (x) => Math.max(0, Math.min(count - 1, Math.round(((x - PAD) / (width - PAD)) * count - 0.5)))
  const spoutX = dragX ?? plantX(Math.min(target, count - 1))
  const canLeft = Math.max(0, Math.min(width - canW + 12, spoutX - spoutOff))
  const bubbleRight = canLeft + canW / 2 < width / 2 // bubble sits beside the can, on the roomier side
  const plants = COLORS.slice(0, count)
  const allGrown = plants.every((_, i) => growth[i] >= MAX)
  const plantH = (i) => plantMax * HEIGHTS[i] * SCALE[growth[i]]

  const grow = useCallback(
    (i) => {
      setGrowth((g) => {
        if (g[i] >= MAX) return g
        const next = [...g]
        next[i] += 1
        const all = next.slice(0, count).every((v) => v >= MAX)
        setMessage(all ? 'Your whole garden is in full bloom. Thank you for visiting!' : `Watered the ${LABELS[COLORS[i]]}. It now has ${STAGE_NAMES[next[i]]}.`)
        return next
      })
    },
    [count],
  )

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

  // tap the can: water the flower below it, or move on to the next thirsty one
  const tapCan = () => {
    let i = Math.min(target, count - 1)
    if (growth[i] >= MAX) {
      const thirsty = plants.map((_, k) => k).filter((k) => growth[k] < MAX)
      if (!thirsty.length) return
      i = thirsty.sort((a, b) => Math.abs(a - i) - Math.abs(b - i))[0]
    }
    pourOn(i)
  }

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
        if (Math.abs(plantX(i) - sx) < Math.max(30, (width - PAD) / count / 2.5)) grow(i)
      }, 750)
    }
    const x = Math.max(spoutOff - 10, Math.min(d.rect.width - 8, e.clientX - d.rect.left - d.offset))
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
      setMessage(`The watering can is over the ${LABELS[COLORS[i]]}.`)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      tapCan()
    }
  }

  useEffect(() => () => { clearTimeout(pourTimer.current); clearInterval(tick.current) }, [])

  // preload every growth stage so swapping bud -> petals -> flower never flickers
  useEffect(() => {
    const base = import.meta.env.BASE_URL
    for (const c of new Set(COLORS)) for (const st of STAGES) new Image().src = `${base}art/grow-${c}-${st}.webp`
  }, [])

  const replant = () => {
    setGrowth(COLORS.map(() => 0))
    setTarget(0)
    setMessage('Replanted. Grow them again!')
  }

  const pourIndex = dragX != null ? nearest(dragX) : Math.min(target, count - 1)
  const dropTop = canH * (SPOUT.y / SPOUT.h) + 12
  const fall = Math.max(30, height - plantH(pourIndex) - dropTop)

  return (
    <div className="grow" ref={box}>
      <div
        className={`grow__can ${pouring ? 'is-pouring' : ''} ${dragX != null ? 'is-dragging' : ''}`}
        style={{ left: canLeft, width: canW }}
      >
        {allGrown ? (
          <div className={`grow__tip grow__tip--done ${bubbleRight ? 'is-right' : 'is-left'}`} id="grow-tip">
            <strong>Your garden is in full bloom!</strong>
            <span>Thank you for visiting.</span>
            <button type="button" className="grow__replant" onClick={replant}>Replant</button>
          </div>
        ) : (
          <p className={`grow__tip ${bubbleRight ? 'is-right' : 'is-left'}`} id="grow-tip">
            <strong>Grow your own flowers</strong>
            <span>Drag or tap the can to water</span>
          </p>
        )}
        <button
          type="button"
          className="grow__can-btn"
          aria-label="Watering can. Press Enter to water the flower below it; use the left and right arrow keys to move between flowers."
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
        <div className="grow__drops" style={{ left: spoutX, top: dropTop, '--fall': `${fall}px` }} aria-hidden="true">
          {Array.from({ length: 9 }, (_, k) => (
            <span key={k} style={{ '--k': k, '--x': `${((k * 37) % 21) - 10}px` }} />
          ))}
        </div>
      )}

      <ul className="grow__bed">
        {plants.map((c, i) => (
          <li key={i} className="grow__slot" style={{ left: plantX(i) }}>
            <button type="button" tabIndex={-1} className="grow__plant" onClick={() => pourOn(i)} aria-label={`Water the ${LABELS[c]}`}>
              <Art
                key={growth[i]}
                name={`grow-${c}-${STAGES[growth[i]]}`}
                h={plantH(i)}
                loading="eager"
                className={`grow__art ${i % 2 ? 'flip' : ''} ${growth[i] >= MAX ? 'is-bloomed' : ''}`}
              />
            </button>
          </li>
        ))}
      </ul>

      <p className="sr-only" aria-live="polite">{message}</p>
    </div>
  )
}
