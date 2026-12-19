import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

// Scroll-scrubbed architectural sketches. They communicate the venue USPs
// (pillarless floor, daylight, proportions) without inventing dimensions.

function useDrawTimeline(ref, build) {
  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut', duration: 1 },
      scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'bottom 45%', scrub: 1 },
    })
    build(tl)
  }, { scope: ref })
}

const PILLARS = [[200, 170], [300, 170], [400, 170], [200, 270], [300, 270], [400, 270]]

export function AumPlan() {
  const ref = useRef(null)
  useDrawTimeline(ref, (tl) => {
    tl.fromTo('.p-room', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4 })
      .fromTo('.p-pillar', { autoAlpha: 0, scale: 0.3, transformOrigin: 'center' }, { autoAlpha: 1, scale: 1, stagger: 0.06, duration: 0.5 }, '-=0.3')
      .fromTo('.p-ghost-label', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, '<')
      .to('.p-pillar', { autoAlpha: 0, scale: 0, stagger: 0.05, duration: 0.6 }, '+=0.2')
      .to('.p-ghost-label', { autoAlpha: 0, duration: 0.3 }, '<')
      .fromTo('.p-open', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 })
      .fromTo('.p-window', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.05, duration: 0.6 })
      .fromTo('.p-sun', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, '-=0.3')
      .fromTo('.p-sun-label', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, '<0.4')
      .fromTo('.p-dim', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6 })
      .fromTo('.p-area', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5 }, '<0.2')
  })

  const topWindows = [110, 190, 270, 350, 430]
  const leftWindows = [110, 170, 230, 290]

  return (
    <svg ref={ref} viewBox="0 0 600 440" className="h-auto w-full" role="img" aria-label="Plan of Aum: a pillarless hall with daylight entering from two sides">
      <defs>
        <linearGradient id="sunTop" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#e2c896" stopOpacity="0.55" />
          <stop offset="1" stopColor="#e2c896" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sunLeft" x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0" stopColor="#e2c896" stopOpacity="0.45" />
          <stop offset="1" stopColor="#e2c896" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g className="p-sun">
        <polygon points="80,70 520,70 590,360 160,360" fill="url(#sunTop)" />
        <polygon points="70,80 70,360 470,430 400,130" fill="url(#sunLeft)" />
      </g>

      <path className="p-room" d="M70 70 H530 V370 H70 Z" pathLength="1" strokeDasharray="1" fill="none" stroke="#f6f0e6" strokeOpacity="0.7" strokeWidth="1.5" />

      {topWindows.map((x) => (
        <line key={x} className="p-window" x1={x} y1="70" x2={x + 55} y2="70" pathLength="1" strokeDasharray="1" stroke="#c9a35f" strokeWidth="5" />
      ))}
      {leftWindows.map((y) => (
        <line key={y} className="p-window" x1="70" y1={y} x2="70" y2={y + 42} pathLength="1" strokeDasharray="1" stroke="#c9a35f" strokeWidth="5" />
      ))}

      {PILLARS.map(([x, y]) => (
        <g key={`${x}-${y}`} className="p-pillar">
          <rect x={x - 9} y={y - 9} width="18" height="18" fill="none" stroke="#f6f0e6" strokeOpacity="0.5" strokeDasharray="3 3" />
          <line x1={x - 9} y1={y - 9} x2={x + 9} y2={y + 9} stroke="#f6f0e6" strokeOpacity="0.35" />
        </g>
      ))}
      <text className="p-ghost-label" x="300" y="225" textAnchor="middle" fill="#f6f0e6" fillOpacity="0.55" fontSize="12" letterSpacing="4" fontFamily="Jost">A TYPICAL HALL</text>

      <g className="p-open">
        <text x="300" y="215" textAnchor="middle" fill="#f6f0e6" fontSize="34" fontFamily="Cormorant Garamond" fontStyle="italic">Uninterrupted</text>
        <text x="300" y="242" textAnchor="middle" fill="#c9a35f" fontSize="11" letterSpacing="5" fontFamily="Jost">ZERO PILLARS · TOTAL FREEDOM</text>
      </g>

      <g className="p-sun-label" fill="#e2c896" fontFamily="Jost" fontSize="10" letterSpacing="4">
        <text x="300" y="56" textAnchor="middle">NATURAL DAYLIGHT</text>
        <text x="52" y="220" textAnchor="middle" transform="rotate(-90 52 220)">NATURAL DAYLIGHT</text>
      </g>

      <path className="p-dim" d="M70 400 H530 M70 393 V407 M530 393 V407" pathLength="1" strokeDasharray="1" stroke="#c9a35f" strokeOpacity="0.8" fill="none" />
      <g className="p-area">
        <rect x="245" y="388" width="110" height="24" fill="#2a080b" />
        <text x="300" y="405" textAnchor="middle" fill="#f6f0e6" fontSize="15" fontFamily="Cormorant Garamond" letterSpacing="1">7,000 sq. ft.</text>
      </g>
    </svg>
  )
}

export function AuraPlan() {
  const ref = useRef(null)
  useDrawTimeline(ref, (tl) => {
    tl.fromTo('.p-room', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4 })
      .fromTo('.p-corner', { autoAlpha: 0, scale: 0.4, transformOrigin: 'center' }, { autoAlpha: 1, scale: 1, stagger: 0.1, duration: 0.5 })
      .fromTo('.p-dim', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.15, duration: 0.6 })
      .fromTo('.p-dim-label', { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.1, duration: 0.4 }, '<0.2')
      .fromTo('.p-zone', { autoAlpha: 0, scaleX: 0, transformOrigin: 'left center' }, { autoAlpha: 1, scaleX: 1, stagger: 0.15, duration: 0.6 })
      .fromTo('.p-zone-label', { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.4 }, '<0.2')
      .fromTo('.p-area', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5 })
  })

  const x = 100, y = 90, w = 400, h = 250
  const corners = [[x, y, 1, 1], [x + w, y, -1, 1], [x + w, y + h, -1, -1], [x, y + h, 1, -1]]
  const zones = [
    { label: 'WELCOME', x: x + 12, w: 100 },
    { label: 'CELEBRATE', x: x + 124, w: 152 },
    { label: 'DINE', x: x + 288, w: 100 },
  ]

  return (
    <svg ref={ref} viewBox="0 0 600 440" className="h-auto w-full" role="img" aria-label="Plan of Aura: a perfectly rectangular, pillarless room">
      <path className="p-room" d={`M${x} ${y} H${x + w} V${y + h} H${x} Z`} pathLength="1" strokeDasharray="1" fill="none" stroke="#1d1311" strokeOpacity="0.75" strokeWidth="1.5" />

      {corners.map(([cx, cy, dx, dy]) => (
        <path key={`${cx}-${cy}`} className="p-corner" d={`M${cx + dx * 18} ${cy} V${cy + dy * 18} H${cx}`} fill="none" stroke="#9c7536" strokeWidth="1.5" />
      ))}

      <path className="p-dim" d={`M${x} ${y - 30} H${x + w} M${x} ${y - 37} V${y - 23} M${x + w} ${y - 37} V${y - 23}`} pathLength="1" strokeDasharray="1" stroke="#9c7536" fill="none" />
      <path className="p-dim" d={`M${x + w + 30} ${y} V${y + h} M${x + w + 23} ${y} H${x + w + 37} M${x + w + 23} ${y + h} H${x + w + 37}`} pathLength="1" strokeDasharray="1" stroke="#9c7536" fill="none" />
      <g fill="#9c7536" fontFamily="Jost" fontSize="10" letterSpacing="4">
        <text className="p-dim-label" x={x + w / 2} y={y - 40} textAnchor="middle">PERFECTLY RECTANGULAR</text>
        <text className="p-dim-label" x={x + w + 48} y={y + h / 2} textAnchor="middle" transform={`rotate(90 ${x + w + 48} ${y + h / 2})`}>PILLARLESS</text>
      </g>

      {zones.map((z) => (
        <g key={z.label}>
          <rect className="p-zone" x={z.x} y={y + 12} width={z.w} height={h - 24} fill="#c9a35f" fillOpacity="0.1" stroke="#c9a35f" strokeOpacity="0.5" strokeDasharray="4 4" />
          <text className="p-zone-label" x={z.x + z.w / 2} y={y + h / 2 + 4} textAnchor="middle" fill="#6b1a20" fontFamily="Jost" fontSize="10" letterSpacing="3">{z.label}</text>
        </g>
      ))}

      <g className="p-area">
        <text x="300" y={y + h + 50} textAnchor="middle" fill="#1d1311" fontSize="30" fontFamily="Cormorant Garamond" fontStyle="italic">2,500 sq. ft.</text>
        <text x="300" y={y + h + 72} textAnchor="middle" fill="#7a6a60" fontSize="10" fontFamily="Jost" letterSpacing="4">ONE ROOM · MANY FORMATS</text>
      </g>
    </svg>
  )
}
