import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../lib/gsap'
import { LogoMark } from './Logo'

const STATS = [
  { value: 2, label: 'Distinctive venues' },
  { value: 9500, label: 'Sq. ft. of celebration', format: true },
  { value: 0, label: 'Pillars to work around' },
  { value: 100, label: 'Percent vegetarian', suffix: '%' },
]

export default function Manifesto() {
  const root = useRef(null)

  useGSAP(() => {
    const split = SplitText.create('.mf-text', { type: 'words' })
    gsap.fromTo(split.words, { opacity: 0.14 }, {
      opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: '.mf-text', start: 'top 80%', end: 'bottom 45%', scrub: true },
    })

    gsap.utils.toArray('.mf-num').forEach((el) => {
      const target = Number(el.dataset.value)
      const obj = { v: 0 }
      gsap.to(obj, {
        v: target, duration: 2.4, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%' },
        onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString('en-IN') + (el.dataset.suffix || '') },
      })
    })

    gsap.from('.mf-stat', { y: 40, autoAlpha: 0, stagger: 0.12, duration: 1.4, scrollTrigger: { trigger: '.mf-stats', start: 'top 88%' } })
    gsap.from('.mf-mark', { y: 60, autoAlpha: 0, rotate: -6, duration: 2, scrollTrigger: { trigger: root.current, start: 'top 70%' } })
    return () => split.revert()
  }, { scope: root })

  return (
    <section ref={root} className="relative bg-ivory px-5 py-28 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow text-gold-deep">The House of Arohan</p>
            <LogoMark className="mf-mark mt-10 hidden w-28 opacity-90 md:block" />
          </div>
          <p className="mf-text font-serif text-[clamp(1.9rem,4vw,3.6rem)] leading-[1.12] font-light text-ink md:col-span-9">
            Arohan, from the Sanskrit for <em className="text-maroon">ascent</em>, is a boutique banqueting house in Andheri West. Two pillarless spaces, an exclusively vegetarian table and a team that treats every celebration as the only one that matters.
          </p>
        </div>

        <div className="mf-stats mt-24 grid grid-cols-2 gap-y-12 border-t border-ink/15 pt-12 md:mt-32 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="mf-stat pr-6">
              <div className="font-serif text-6xl font-light text-maroon md:text-7xl">
                <span className="mf-num" data-value={s.value} data-suffix={s.suffix || ''}>0</span>
              </div>
              <p className="eyebrow mt-4 text-stone">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
