import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { LogoMark } from './Logo'

export default function Preloader({ onDone }) {
  const root = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.fromTo('.pl-mark', { clipPath: 'inset(100% 0 0 0)', y: 30 }, { clipPath: 'inset(0% 0 0 0)', y: 0, duration: 1.8, ease: 'expo.inOut' })
      .fromTo('.pl-sheen', { xPercent: -120 }, { xPercent: 120, duration: 1.4, ease: 'power2.inOut' }, '-=0.6')
      .from('.pl-letter', { yPercent: 120, stagger: 0.06, duration: 1.2 }, '-=1.2')
      .from('.pl-sub', { autoAlpha: 0, letterSpacing: '0.2em', duration: 1.4 }, '-=0.8')
      .to('.pl-inner', { autoAlpha: 0, y: -40, duration: 0.9, ease: 'power3.in' }, '+=0.35')
      .add(() => onDone?.(), '-=0.2')
      .to(root.current, { yPercent: -100, duration: 1.4, ease: 'expo.inOut' }, '-=0.3')
      .set(root.current, { display: 'none' })
  }, { scope: root })

  return (
    <div ref={root} className="velvet fixed inset-0 z-[100] flex items-center justify-center">
      <div className="pl-inner flex flex-col items-center">
        <div className="pl-mark relative overflow-hidden">
          <LogoMark className="w-32 md:w-44" />
          <span className="pl-sheen pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent mix-blend-overlay" />
        </div>
        <div className="mt-8 flex overflow-hidden pl-[0.5em] font-serif text-3xl tracking-[0.5em] text-ivory md:text-4xl">
          {'AROHAN'.split('').map((l, i) => <span key={i} className="pl-letter inline-block">{l}</span>)}
        </div>
        <p className="pl-sub eyebrow mt-4 text-gold">Banquets &amp; Hospitality</p>
      </div>
    </div>
  )
}
