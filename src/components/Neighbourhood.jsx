import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { RevealText, Reveal } from './Reveal'
import { LogoMark } from './Logo'

// Approximate relative bearings from Andheri West; a stylised orientation, not a map.
const PLACES = [
  { name: 'Goregaon', x: 62, y: 10 },
  { name: 'Lokhandwala', x: 26, y: 26 },
  { name: 'Versova', x: 10, y: 50 },
  { name: 'Juhu', x: 22, y: 80 },
  { name: 'Vile Parle', x: 66, y: 86 },
]

export default function Neighbourhood() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.from('.n-ring', { scale: 0.4, autoAlpha: 0, stagger: 0.15, duration: 2, scrollTrigger: { trigger: '.n-map', start: 'top 80%' } })
    gsap.to('.n-spin', { rotate: 360, duration: 90, repeat: -1, ease: 'none', transformOrigin: '50% 50%' })
    gsap.from('.n-place', { autoAlpha: 0, scale: 0.6, stagger: 0.12, duration: 1.2, delay: 0.6, scrollTrigger: { trigger: '.n-map', start: 'top 80%' } })
    gsap.fromTo('.n-path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.12, duration: 1.6, delay: 0.5, ease: 'power2.inOut', scrollTrigger: { trigger: '.n-map', start: 'top 80%' } })
  }, { scope: root })

  return (
    <section ref={root} className="velvet relative overflow-hidden px-5 py-28 text-ivory md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1500px] items-center gap-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-6 text-gold">Location</p>
          <RevealText className="display text-[clamp(2.8rem,5.5vw,5.2rem)]">
            At the heart of the <em className="gold-text">western suburbs.</em>
          </RevealText>
          <Reveal className="mt-8 max-w-md leading-relaxed text-ivory/65">
            Set in Andheri West, Arohan is an easy journey for families and businesses across Juhu, Vile Parle, Lokhandwala, Versova, Goregaon and the neighbourhoods around them.
          </Reveal>
          <Reveal className="mt-10 flex flex-wrap gap-x-8 gap-y-3" stagger={0.06} y={16}>
            {['Andheri West', ...PLACES.map((p) => p.name)].map((n) => (
              <span key={n} className="eyebrow text-ivory/70">{n}</span>
            ))}
          </Reveal>
        </div>

        <div className="n-map relative mx-auto aspect-square w-full max-w-[560px]">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
            {[46, 34, 22].map((r) => (
              <circle key={r} className="n-ring" cx="50" cy="50" r={r} fill="none" stroke="#c9a35f" strokeOpacity="0.25" strokeWidth="0.2" style={{ transformOrigin: '50% 50%' }} />
            ))}
            <g className="n-spin">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#c9a35f" strokeOpacity="0.5" strokeWidth="0.25" strokeDasharray="0.6 2.4" />
            </g>
            {PLACES.map((p) => (
              <line key={p.name} className="n-path" x1="50" y1="50" x2={p.x} y2={p.y} pathLength="1" strokeDasharray="1" stroke="#c9a35f" strokeOpacity="0.45" strokeWidth="0.2" />
            ))}
          </svg>

          {PLACES.map((p) => (
            <div key={p.name} className="n-place absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <span className="h-2 w-2 rotate-45 bg-gold" />
              <span className="eyebrow whitespace-nowrap !text-[0.6rem] text-ivory/80">{p.name}</span>
            </div>
          ))}

          <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
            <span className="flex h-24 w-24 items-center justify-center rounded-full border border-gold/40 bg-velvet md:h-28 md:w-28">
              <LogoMark className="w-14 md:w-16" />
            </span>
            <span className="eyebrow mt-3 text-gold">Andheri West</span>
          </div>
        </div>
      </div>
    </section>
  )
}
