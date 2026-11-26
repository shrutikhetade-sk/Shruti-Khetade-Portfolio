import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Art } from './Art'
import WateringCan, { SPOUT } from './WateringCan'

// "Grow your own flowers": painted flowers that visitors water with a watering can.
// Each flower grows from a bud to a full flower (images made from Shruti's own painting).
// Drag the can, tap it, tap a flower, or use the keyboard (arrows + Enter/Space).

const COLORS = ['orange', 'pink', 'blue', 'purple', 'orange', 'blue', 'pink', 'purple', 'orange', 'pink', 'blue', 'purple', 'orange', 'blue', 'pink', 'purple']
const LABELS = { orange: 'orange flower', pink: 'pink flower', blue: 'blue flower', purple: 'purple flower' }
// same height range as the bloomed bed (0.66-0.98 of the garden), so the grown garden reads as one
const HEIGHTS = [0.95, 0.72, 0.88, 0.68, 0.98, 0.78, 0.9, 0.7, 0.84, 0.96, 0.74, 0.86, 0.69, 0.93, 0.8, 0.9]
const STAGES = ['bud', 'bud', 'full'] // small bud -> taller bud -> full flower
const STAGE_NAMES = ['a small bud', 'a bigger bud', 'a full flower']
const SCALE = [0.42, 0.64, 1] // small bud -> taller bud -> full flower
const MAX = STAGES.length - 1
const POUR_MS = 950

// seeded random so the garden looks the same on every visit
const rand = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
const STEMS = ['stem-dark', 'stem-long', 'stem-light', 'stem-long', 'stem-dark']
const GRASS = ['grass-tuft', 'grass-tuft', 'grass-tuft', 'grass-tuft', 'grass-tuft', 'grass-bush']
const GREENS = ['', 'grass--deep', 'grass--light', '']

const reduceMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export default function GrowGarden({ compact = false, bare = false }) {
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
      setCount(compact ? Math.max(3, Math.min(5, Math.round(w / 90))) : Math.max(3, Math.min(COLORS.length, Math.round(w / 78))))
    })
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  // geometry, all derived from the garden's size
  const { w: width, h: height } = size
  const canH = Math.round(Math.min(84, Math.max(46, height * 0.62)))
  const canW = (canH * SPOUT.w) / SPOUT.h
  const canTop = -Math.round(canH * 0.95) // the can hovers above the sprouts, drops fall onto them
  const spoutOff = (SPOUT.x / SPOUT.w) * canW
  const plantMax = Math.max(40, height - 2) // full-flower height fills the bed
  const PAD = compact ? spoutOff - 8 : 0
  const plantX = (i) => PAD + ((i + 0.5) / count) * (width - PAD)
  const nearest = (x) => Math.max(0, Math.min(count - 1, Math.round(((x - PAD) / (width - PAD)) * count - 0.5)))
  const spoutX = dragX ?? plantX(Math.min(target, count - 1))
  // near the left edge the can turns to face left, so its spout reaches the first flower while it stays in the zone
  const flipCan = spoutX - spoutOff < 0
  const canLeft = flipCan ? Math.max(0, spoutX - (canW - spoutOff)) : Math.min(width - canW + 12, spoutX - spoutOff)
  const bubbleRight = canLeft + canW / 2 < width / 2 // bubble sits beside the can, on the roomier side
  const bubbleSide = width < 400 ? 'is-above' : bubbleRight ? 'is-right' : 'is-left' // narrow zones: above the can
  const TIP_W = 172
  // above the can, keep the bubble inside the watering zone so it never reaches the text column
  const tipLeft = Math.max(-canLeft, Math.min((canW - TIP_W) / 2, width - canLeft - TIP_W))
  const tipStyle = bubbleSide === 'is-above' ? { left: tipLeft, right: 'auto', width: TIP_W, '--arrow': `${canLeft + canW / 2 - (canLeft + tipLeft) - 7}px` } : undefined
  const plants = COLORS.slice(0, count)
  const allGrown = plants.every((_, i) => growth[i] >= MAX)
  const plantH = (i) => plantMax * HEIGHTS[i] * SCALE[growth[i]]

  // a realistic bed: leafy stems behind the flowers, dense grass in front of their bases
  const bed = useMemo(() => {
    if (!width) return { back: [], front: [] }
    const rnd = rand(7)
    const span = width + 30
    const back = []
    for (let i = 0; i <= count; i++) {
      const per = 3
      for (let k = 0; k < per; k++) {
        const x = ((i + k / per) / count) * width + (rnd() - 0.5) * 18
        back.push({ name: STEMS[Math.floor(rnd() * STEMS.length)], x, h: plantMax * (0.32 + rnd() * 0.3), rot: (rnd() - 0.5) * 16, flip: rnd() > 0.5 })
      }
    }
    const front = []
    const n = Math.max(20, Math.round(span / 17))
    for (let k = 0; k < n; k++) {
      const x = -15 + (k / (n - 1)) * span + (rnd() - 0.5) * 10
      const name = GRASS[Math.floor(rnd() * GRASS.length)]
      front.push({ name, x, h: plantMax * (name === 'grass-bush' ? 0.09 : 0.13) + rnd() * plantMax * 0.07, flip: rnd() > 0.5, tone: GREENS[Math.floor(rnd() * GREENS.length)] })
    }
    return { back, front }
  }, [width, count, plantMax, PAD])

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
    const x = Math.max(compact ? spoutOff - 10 : 10, Math.min(d.rect.width - 8, e.clientX - d.rect.left - d.offset))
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
    for (const c of new Set(COLORS)) for (const st of new Set(STAGES)) new Image().src = `${base}art/grow-${c}-${st}.webp`
  }, [])

  const replant = () => {
    setGrowth(COLORS.map(() => 0))
    setTarget(0)
    setMessage('Replanted. Grow them again!')
  }

  const pourIndex = dragX != null ? nearest(dragX) : Math.min(target, count - 1)
  const dropTop = canTop + canH * (SPOUT.y / SPOUT.h) + 8
  const fall = Math.max(30, height - plantH(pourIndex) - dropTop)

  return (
    <div className="grow" ref={box}>
      <div
        className={`grow__can ${pouring ? 'is-pouring' : ''} ${dragX != null ? 'is-dragging' : ''} ${flipCan ? 'is-flipped' : ''}`}
        style={{ left: canLeft, width: canW, top: canTop }}
      >
        {allGrown ? (
          <div className={`grow__tip grow__tip--done ${bubbleSide}`} id="grow-tip" style={tipStyle}>
            <strong>Your garden is in full bloom!</strong>
            <span>Thank you for visiting.</span>
            <button type="button" className="grow__replant" onClick={replant}>Replant</button>
          </div>
        ) : (
          <p className={`grow__tip ${bubbleSide}`} id="grow-tip" style={tipStyle}>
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

      {!bare && <div className="grow__layer grow__layer--back" aria-hidden="true">
        {bed.back.map((b, k) => (
          <Art key={k} name={b.name} h={b.h} loading="eager" className={`grow__stem ${b.flip ? 'flip' : ''}`}
            style={{ left: b.x, rotate: `${b.rot}deg` }} />
        ))}
      </div>}

      <ul className="grow__bed">
        {plants.map((c, i) => (
          <li key={i} className="grow__slot" style={{ left: plantX(i) }}>
            <button type="button" tabIndex={-1} className="grow__plant" onClick={() => pourOn(i)} aria-label={`Water the ${LABELS[c]}`}>
              <Art
                key={STAGES[growth[i]]}
                name={`grow-${c}-${STAGES[growth[i]]}`}
                h={plantH(i)}
                loading="eager"
                className={`grow__art ${i % 2 ? 'flip' : ''} ${growth[i] >= MAX ? 'is-bloomed' : ''}`}
              />
            </button>
          </li>
        ))}
      </ul>

      {!bare && <div className="grow__layer grow__layer--front" aria-hidden="true">
        {bed.front.map((g, k) => (
          <Art key={k} name={g.name} h={g.h} loading="eager" className={`grow__grass ${g.tone} ${g.flip ? 'flip' : ''}`} style={{ left: g.x }} />
        ))}
      </div>}

      <p className="sr-only" aria-live="polite">{message}</p>
    </div>
  )
}

/** The part of the garden that is already in full bloom: Shruti's painted flowers,
 *  leafy stems and grass, packed like a real flower bed. Decorative only. */
const BLOOMS = ['grow-orange-full', 'tulip-pink', 'grow-purple-full', 'grow-blue-full', 'orange-stem', 'grow-pink-full', 'blue-stem', 'grow-orange-full', 'grow-purple-full', 'tulip-pink', 'grow-pink-full', 'grow-blue-full']
export function BloomBed({ bloomUntil = 1 }) {
  const box = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])
  const items = useMemo(() => {
    const { w, h } = size
    if (!w) return { back: [], flowers: [], front: [] }
    const rnd = rand(21)
    const fw = w * bloomUntil // bloomed flowers stop where the watering part begins
    const n = Math.max(3, Math.round(fw / 78))
    const nb = Math.max(4, Math.round(w / 78))
    const flowers = Array.from({ length: n }, (_, i) => ({
      name: BLOOMS[i % BLOOMS.length],
      x: fw * 0.03 + (i / Math.max(1, n - 1)) * fw * (bloomUntil < 1 ? 0.92 : 0.94) + (rnd() - 0.5) * (fw / n) * 0.3,
      h: h * (0.66 + rnd() * 0.32), flip: rnd() > 0.5,
    }))
    // one continuous row of leafy stems and ferns across the whole garden
    const back = Array.from({ length: nb * 2 + 1 }, (_, i) => ({
      name: STEMS[Math.floor(rnd() * STEMS.length)], x: (i / (nb * 2)) * w + (rnd() - 0.5) * 16,
      h: h * (0.36 + rnd() * 0.34), rot: (rnd() - 0.5) * 16, flip: rnd() > 0.5,
    }))
    const m = Math.max(14, Math.round(w / 20))
    const front = Array.from({ length: m }, (_, k) => {
      const name = GRASS[Math.floor(rnd() * GRASS.length)]
      const x = -10 + (k / (m - 1)) * (w + 20) + (rnd() - 0.5) * 10
      const low = x > fw ? 0.6 : 1 // shorter grass where the small buds grow, so they stay visible
      return { name, x, h: (h * (name === 'grass-bush' ? 0.12 : 0.17) + rnd() * h * 0.08) * low, flip: rnd() > 0.5, tone: GREENS[Math.floor(rnd() * GREENS.length)] }
    })
    return { back, flowers, front }
  }, [size, bloomUntil])
  return (
    <div className="bloom-bed" ref={box} aria-hidden="true">
      <div className="grow__layer grow__layer--back">
        {items.back.map((b, k) => (
          <Art key={k} name={b.name} h={b.h} loading="eager" className={`grow__stem ${b.flip ? 'flip' : ''}`} style={{ left: b.x, rotate: `${b.rot}deg` }} />
        ))}
      </div>
      <div className="grow__layer bloom-bed__flowers">
        {items.flowers.map((f, k) => (
          <Art key={k} name={f.name} h={f.h} loading="eager" className={`grow__stem bloom-bed__flower ${f.flip ? 'flip' : ''}`} style={{ left: f.x, '--d': `${k * 90}ms` }} />
        ))}
      </div>
      <div className="grow__layer grow__layer--front">
        {items.front.map((g, k) => (
          <Art key={k} name={g.name} h={g.h} loading="eager" className={`grow__grass ${g.tone} ${g.flip ? 'flip' : ''}`} style={{ left: g.x }} />
        ))}
      </div>
    </div>
  )
}

/** Phones: a small "Grow your own flowers" button that opens the watering garden in a modal. */
export function GrowModal() {
  const dlg = useRef(null)
  const [open, setOpen] = useState(false)
  const show = () => { setOpen(true); dlg.current?.showModal() }
  const close = () => dlg.current?.close()
  return (
    <>
      <button type="button" className="grow-open" onClick={show}>
        <span aria-hidden="true">🌱</span> Grow your own flowers
      </button>
      <dialog
        ref={dlg}
        className="grow-modal"
        aria-labelledby="grow-modal-title"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dlg.current && close()}
      >
        <div className="grow-modal__head">
          <h2 id="grow-modal-title">Grow your own flowers</h2>
          <button type="button" className="grow-modal__close" onClick={close} aria-label="Close">✕</button>
        </div>
        <p className="grow-modal__hint">Drag or tap the watering can, or tap a bud, to water it.</p>
        <div className="grow-modal__garden">{open && <GrowGarden compact />}</div>
      </dialog>
    </>
  )
}
