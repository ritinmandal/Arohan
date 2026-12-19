import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { scrollTo } from '../lib/smooth'
import { RevealText, Reveal } from './Reveal'

const VENUES = [
  {
    id: '#aum', no: '01', name: 'Aum', area: '7,000', img: '/images/aum-hall.jpg',
    line: 'The grand hall. Expansive, pillarless and filled with daylight from two sides.',
    for: 'Weddings · Receptions · Large celebrations',
  },
  {
    id: '#aura', no: '02', name: 'Aura', area: '2,500', img: '/images/aura-table.jpg',
    line: 'The intimate salon. A perfectly proportioned room for beautifully curated gatherings.',
    for: 'Intimate weddings · Showers · Private dinners',
  },
]

export default function Venues() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.utils.toArray('.v-card').forEach((card, i) => {
      gsap.fromTo(card.querySelector('.v-frame'), { clipPath: 'inset(12% 12% 12% 12%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 35%', scrub: 1 },
      })
      gsap.fromTo(card.querySelector('img'), { scale: 1.4 }, {
        scale: 1.05, ease: 'none',
        scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 35%', scrub: 1 },
      })
      gsap.from(card.querySelector('.v-meta'), { y: 50, autoAlpha: 0, delay: i * 0.1, scrollTrigger: { trigger: card, start: 'top 60%' } })
    })
  }, { scope: root })

  return (
    <section id="venues" ref={root} className="bg-ivory px-5 pb-28 md:px-10 md:pb-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 flex flex-col justify-between gap-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-6 text-gold-deep">Two spaces · One standard</p>
            <RevealText className="display text-[clamp(2.8rem,6.5vw,6rem)] text-ink">
              Choose your <em className="text-maroon">scale.</em>
            </RevealText>
          </div>
          <Reveal className="max-w-sm text-stone">
            Whether you are welcoming a few dozen of your closest or several hundred guests, each venue is designed to feel complete, considered and entirely yours.
          </Reveal>
        </div>

        <div className="grid gap-16 md:grid-cols-2 md:gap-10">
          {VENUES.map((v, i) => (
            <a
              key={v.name}
              href={v.id}
              onClick={(e) => { e.preventDefault(); scrollTo(v.id) }}
              className={`v-card group block ${i === 1 ? 'md:mt-40' : ''}`}
            >
              <div className="v-frame relative aspect-[4/5] overflow-hidden bg-velvet">
                <img src={v.img} alt={`${v.name} venue`} loading="lazy" className="h-full w-full object-cover transition-[filter] duration-1000 group-hover:brightness-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-velvet/85 via-velvet/10 to-transparent" />
                <span className="absolute top-6 left-6 eyebrow text-ivory/80">{v.no}</span>
                <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between text-ivory">
                  <h3 className="display text-[clamp(4.5rem,10vw,8.5rem)] transition-transform duration-1000 ease-[var(--ease-luxe)] group-hover:-translate-y-2">{v.name}</h3>
                  <span className="mb-4 text-right">
                    <span className="block font-serif text-3xl">{v.area}</span>
                    <span className="eyebrow text-gold">sq. ft.</span>
                  </span>
                </div>
              </div>
              <div className="v-meta mt-8 flex items-start justify-between gap-6">
                <div>
                  <p className="max-w-sm font-serif text-2xl leading-snug text-ink">{v.line}</p>
                  <p className="eyebrow mt-4 text-stone">{v.for}</p>
                </div>
                <span className="mt-2 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-700 group-hover:border-gold group-hover:bg-gold group-hover:text-velvet">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
