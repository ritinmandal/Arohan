import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../lib/gsap'
import { scrollTo } from '../lib/smooth'

const USPS = ['Pillarless', 'Sunlit', 'Exclusively Vegetarian', 'Dedicated Kitchens', 'Personalised Hospitality', 'Andheri West']

export default function Hero({ ready }) {
  const root = useRef(null)

  useGSAP(() => {
    if (!ready) return
    const split = SplitText.create('.h-title', { type: 'lines,words', mask: 'lines' })
    gsap.set('.h-anim', { autoAlpha: 1 })
    gsap.timeline()
      .fromTo('.h-img', { scale: 1.35 }, { scale: 1.08, duration: 3.2, ease: 'expo.out' }, 0)
      .from(split.words, { yPercent: 120, stagger: 0.07, duration: 1.6 }, 0.25)
      .from('.h-fade', { autoAlpha: 0, y: 30, stagger: 0.12, duration: 1.4 }, 0.8)
      .from('.h-line', { scaleX: 0, transformOrigin: 'left', duration: 1.8, ease: 'expo.inOut' }, 0.6)

    gsap.to('.h-media', {
      yPercent: 18, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
    })
    gsap.to('.h-content', {
      yPercent: -30, autoAlpha: 0, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: '70% top', scrub: true },
    })
    return () => split.revert()
  }, { scope: root, dependencies: [ready] })

  const jump = (href) => (e) => { e.preventDefault(); scrollTo(href) }

  return (
    <section id="top" ref={root} className="velvet relative flex min-h-[100svh] flex-col overflow-hidden text-ivory">
      <div className="h-media absolute inset-0 overflow-hidden">
        <img src="/images/hero.jpg" alt="A softly lit wedding stage dressed in ivory florals" className="h-img h-full w-full scale-[1.35] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-velvet/80 via-velvet/40 to-velvet" />
        <div className="absolute inset-0 bg-gradient-to-r from-velvet/85 via-velvet/30 to-transparent" />
      </div>

      <div className="h-content h-anim invisible relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-end px-5 pt-32 pb-14 md:px-10 md:pb-20">
        <p className="h-fade eyebrow mb-8 text-gold">Boutique Banqueting · Andheri West, Mumbai</p>
        <h1 className="h-title display max-w-[13ch] text-[clamp(3.2rem,9.5vw,9rem)]">
          Every celebration, <em className="gold-text pr-2 font-light">elevated.</em>
        </h1>
        <div className="h-line hairline mt-12 mb-10 max-w-3xl text-gold" />
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p className="h-fade max-w-md text-base leading-relaxed text-ivory/75 md:text-lg">
            Two distinctive, pillarless spaces, <span className="text-ivory">Aum</span> and <span className="text-ivory">Aura</span>, each with its own character, and one standard of graceful, exclusively vegetarian hospitality.
          </p>
          <div className="h-fade flex flex-wrap gap-4">
            <a href="#visit" onClick={jump('#visit')} className="btn btn-gold">Plan a private visit</a>
            <a href="#venues" onClick={jump('#venues')} className="btn btn-line text-ivory">Discover the venues</a>
          </div>
        </div>
      </div>

      <div className="h-anim h-fade invisible relative z-10 overflow-hidden border-t border-gold/20 py-5">
        <div className="marquee-track flex w-max">
          {[...USPS, ...USPS, ...USPS, ...USPS].map((u, i) => (
            <span key={i} className="eyebrow flex items-center gap-10 pr-10 whitespace-nowrap text-ivory/60">
              {u}<span className="text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
