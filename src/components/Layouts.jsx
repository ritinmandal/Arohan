import { useMemo, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { RevealText, Reveal } from './Reveal'

const POOL = 150
const VB = { w: 1000, h: 620 }

// Room footprints are proportional illustrations, not measured drawings.
const ROOMS = {
  Aum: { x: 50, y: 40, w: 900, h: 540 },
  Aura: { x: 210, y: 150, w: 580, h: 330 },
}

const FORMATS = [
  { key: 'banquet', label: 'Banquet', note: 'Round tables with a stage and live counters. The classic for receptions and family celebrations.' },
  { key: 'ceremony', label: 'Ceremony', note: 'A mandap or stage framed by a central aisle, with every guest enjoying a clear view.' },
  { key: 'theatre', label: 'Theatre', note: 'Row seating towards a stage, suited to launches, conferences and cultural evenings.' },
  { key: 'cocktail', label: 'Soirée', note: 'Standing tables, lounges and counters. Ideal for sangeet nights, birthdays and mixers.' },
]

function ring(cx, cy, r, n) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]
  })
}

function grid(x0, x1, y0, y1, cols, rows) {
  const pts = []
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      pts.push([x0 + (cols === 1 ? 0 : (c / (cols - 1)) * (x1 - x0)), y0 + (rows === 1 ? 0 : (r / (rows - 1)) * (y1 - y0))])
  return pts
}

function build(venue, format) {
  const R = ROOMS[venue]
  const big = venue === 'Aum'
  const s = big ? 1 : 0.82
  const seats = []
  const furniture = []
  const stageW = R.w * 0.1

  if (format === 'banquet') {
    furniture.push({ type: 'stage', x: R.x + 14, y: R.y + R.h * 0.3, w: stageW, h: R.h * 0.4, label: 'STAGE' })
    furniture.push({ type: 'counter', x: R.x + R.w * 0.3, y: R.y + R.h - 26, w: R.w * 0.6, h: 12, label: 'LIVE COUNTERS' })
    const centres = big
      ? grid(R.x + R.w * 0.3, R.x + R.w * 0.9, R.y + R.h * 0.18, R.y + R.h * 0.72, 5, 3)
      : grid(R.x + R.w * 0.36, R.x + R.w * 0.86, R.y + R.h * 0.25, R.y + R.h * 0.62, 3, 2)
    centres.forEach(([cx, cy]) => {
      furniture.push({ type: 'round', cx, cy, r: 26 * s })
      seats.push(...ring(cx, cy, 40 * s, 8))
    })
  }

  if (format === 'ceremony') {
    const m = big ? 120 : 90
    furniture.push({ type: 'mandap', x: R.x + 30, y: R.y + R.h / 2 - m / 2, w: m, h: m })
    furniture.push({ type: 'aisle', x: R.x + 30 + m, y: R.y + R.h / 2 - 14, w: R.w - m - 60, h: 28 })
    const x0 = R.x + 30 + m + 50, x1 = R.x + R.w - 40
    const cols = big ? 9 : 5, rows = big ? 5 : 4
    seats.push(...grid(x0, x1, R.y + 50, R.y + R.h / 2 - 40, cols, rows))
    seats.push(...grid(x0, x1, R.y + R.h / 2 + 40, R.y + R.h - 50, cols, rows))
  }

  if (format === 'theatre') {
    furniture.push({ type: 'stage', x: R.x + 14, y: R.y + R.h * 0.15, w: stageW, h: R.h * 0.7, label: 'STAGE' })
    const x0 = R.x + stageW + 70, x1 = R.x + R.w - 40
    const cols = big ? 13 : 8, rows = big ? 11 : 7
    seats.push(...grid(x0, x1, R.y + 40, R.y + R.h / 2 - 30, cols, Math.floor(rows / 2)))
    seats.push(...grid(x0, x1, R.y + R.h / 2 + 30, R.y + R.h - 40, cols, Math.ceil(rows / 2)))
  }

  if (format === 'cocktail') {
    furniture.push({ type: 'counter', x: R.x + 24, y: R.y + 24, w: 14, h: R.h - 48, label: '' })
    furniture.push({ type: 'counter', x: R.x + R.w * 0.25, y: R.y + R.h - 34, w: R.w * 0.5, h: 12, label: 'LIVE COUNTERS' })
    furniture.push({ type: 'lounge', x: R.x + R.w - 90 * s, y: R.y + 30, w: 60 * s, h: R.h * 0.35 })
    const centres = big
      ? [[260, 140], [400, 200], [560, 130], [700, 220], [320, 320], [480, 380], [640, 340], [800, 420], [260, 470], [420, 500], [600, 470], [770, 490]]
      : [[330, 230], [470, 210], [610, 250], [380, 360], [530, 370], [660, 390]]
    centres.forEach(([cx, cy], i) => {
      furniture.push({ type: 'high', cx, cy, r: 9 * s })
      seats.push(...ring(cx, cy, 24 * s, i % 2 ? 5 : 6).map(([x, y], j) => [x + (j % 2 ? 3 : -2), y + (j % 3 ? 2 : -3)]))
    })
  }

  return { seats: seats.slice(0, POOL), furniture }
}

function Furniture({ f }) {
  const stroke = '#c9a35f'
  if (f.type === 'round' || f.type === 'high')
    return <circle cx={f.cx} cy={f.cy} r={f.r} fill="#c9a35f" fillOpacity={f.type === 'high' ? 0.5 : 0.12} stroke={stroke} strokeOpacity="0.7" />
  if (f.type === 'mandap')
    return (
      <g>
        <rect x={f.x} y={f.y} width={f.w} height={f.h} fill="#c9a35f" fillOpacity="0.12" stroke={stroke} />
        {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => <circle key={`${a}${b}`} cx={f.x + a * f.w} cy={f.y + b * f.h} r="6" fill={stroke} />)}
        <text x={f.x + f.w / 2} y={f.y + f.h / 2 + 4} textAnchor="middle" fill="#e2c896" fontSize="11" letterSpacing="3" fontFamily="Jost">MANDAP</text>
      </g>
    )
  if (f.type === 'aisle') return <rect x={f.x} y={f.y} width={f.w} height={f.h} fill="#c9a35f" fillOpacity="0.08" />
  return (
    <g>
      <rect x={f.x} y={f.y} width={f.w} height={f.h} fill="#c9a35f" fillOpacity={f.type === 'lounge' ? 0.12 : 0.25} stroke={stroke} strokeOpacity="0.6" />
      {f.label && (
        <text
          x={f.x + f.w / 2} y={f.y + f.h / 2 + 4} textAnchor="middle" fill="#e2c896" fontSize="10" letterSpacing="3" fontFamily="Jost"
          transform={f.h > f.w ? `rotate(-90 ${f.x + f.w / 2} ${f.y + f.h / 2})` : undefined}
        >
          {f.label}
        </text>
      )}
    </g>
  )
}

export default function Layouts() {
  const [venue, setVenue] = useState('Aum')
  const [format, setFormat] = useState('banquet')
  const root = useRef(null)
  const svg = useRef(null)
  const layout = useMemo(() => build(venue, format), [venue, format])
  const room = ROOMS[venue]

  useGSAP(() => {
    const dots = gsap.utils.toArray('.seat', svg.current)
    const centre = [room.x + room.w / 2, room.y + room.h / 2]
    dots.forEach((d, i) => {
      const p = layout.seats[i]
      gsap.to(d, {
        attr: { cx: p ? p[0] : centre[0], cy: p ? p[1] : centre[1] },
        opacity: p ? 1 : 0,
        duration: 1.2,
        delay: (i % 40) * 0.008,
        ease: 'expo.inOut',
        overwrite: true,
      })
    })
    gsap.fromTo('.furn > *', { opacity: 0, scale: 0.85, transformOrigin: 'center' }, { opacity: 1, scale: 1, duration: 1, stagger: 0.03, delay: 0.35, ease: 'expo.out' })
    gsap.to('.room', { attr: { x: room.x, y: room.y, width: room.w, height: room.h }, duration: 1.2, ease: 'expo.inOut', overwrite: true })
  }, { scope: svg, dependencies: [layout, room] })

  const active = FORMATS.find((f) => f.key === format)
  const tab = (on) => `relative px-5 py-3 text-xs tracking-[0.25em] uppercase transition-colors duration-500 ${on ? 'text-velvet' : 'text-ivory/70 hover:text-ivory'}`

  return (
    <section id="layouts" ref={root} className="relative bg-velvet px-5 py-28 text-ivory md:px-10 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-6 text-gold">Flexible by design</p>
            <RevealText className="display text-[clamp(2.8rem,5.5vw,5.2rem)]">
              One room, <em className="gold-text">many moods.</em>
            </RevealText>
            <Reveal className="mt-8 max-w-md leading-relaxed text-ivory/65">
              With not a single pillar in either venue, your décor, seating and staging can go exactly where you imagine them. Choose a venue and a format to see the space reshape itself.
            </Reveal>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7 lg:items-end lg:justify-end">
            <div className="inline-flex border border-ivory/15 p-1" role="tablist" aria-label="Venue">
              {Object.keys(ROOMS).map((v) => (
                <button key={v} role="tab" aria-selected={venue === v} onClick={() => setVenue(v)} className={tab(venue === v)}>
                  {venue === v && <span className="absolute inset-0 -z-0 bg-gold" />}
                  <span className="relative">{v}</span>
                </button>
              ))}
            </div>
            <div className="inline-flex flex-wrap border border-ivory/15 p-1" role="tablist" aria-label="Format">
              {FORMATS.map((f) => (
                <button key={f.key} role="tab" aria-selected={format === f.key} onClick={() => setFormat(f.key)} className={tab(format === f.key)}>
                  {format === f.key && <span className="absolute inset-0 bg-ivory" />}
                  <span className="relative">{f.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="mt-14 border border-ivory/10 bg-wine/50 p-3 md:p-8">
          <svg ref={svg} viewBox={`0 0 ${VB.w} ${VB.h}`} className="h-auto w-full" role="img" aria-label={`${venue} arranged for ${active.label}`}>
            <defs>
              <pattern id="floor" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M24 0H0V24" fill="none" stroke="#f6f0e6" strokeOpacity="0.04" />
              </pattern>
            </defs>
            <rect className="room" x={ROOMS.Aum.x} y={ROOMS.Aum.y} width={ROOMS.Aum.w} height={ROOMS.Aum.h} fill="url(#floor)" stroke="#f6f0e6" strokeOpacity="0.5" strokeWidth="1.5" />
            <g className="furn" key={`${venue}-${format}`}>
              {layout.furniture.map((f, i) => <Furniture key={i} f={f} />)}
            </g>
            {Array.from({ length: POOL }, (_, i) => (
              <circle key={i} className="seat" cx={VB.w / 2} cy={VB.h / 2} r="4.5" fill="#f6f0e6" opacity="0" />
            ))}
          </svg>
        </Reveal>

        <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <p key={format} className="max-w-xl font-serif text-2xl leading-snug text-ivory/90">{active.note}</p>
          <p className="eyebrow max-w-xs text-ivory/45 md:text-right">Indicative layouts. Final capacities are confirmed during your site visit.</p>
        </div>
      </div>
    </section>
  )
}
