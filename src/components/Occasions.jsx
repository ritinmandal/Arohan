import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { RevealText } from './Reveal'

const OCCASIONS = [
  { name: 'Weddings', detail: 'Ceremonies & receptions', venue: 'Aum · Aura', img: '/images/occ-wedding.jpg' },
  { name: 'Engagements', detail: 'Ring ceremonies & roka', venue: 'Aum · Aura', img: '/images/occ-engagement.jpg' },
  { name: 'Pre-wedding', detail: 'Mehendi, haldi & sangeet', venue: 'Aum', img: '/images/occ-florals.jpg' },
  { name: 'Birthdays & Anniversaries', detail: 'Milestones, beautifully marked', venue: 'Aura · Aum', img: '/images/long-table.jpg' },
  { name: 'Baby Showers & Naming', detail: 'Godh bharai & naamkaran', venue: 'Aura', img: '/images/table-florals.jpg' },
  { name: 'Religious Functions', detail: 'Poojas, satsangs & havans', venue: 'Aum · Aura', img: '/images/occ-aisle.jpg' },
  { name: 'Corporate', detail: 'Offsites, launches & dinners', venue: 'Aum · Aura', img: '/images/occ-corporate.jpg' },
]

export default function Occasions() {
  const root = useRef(null)
  const float = useRef(null)
  const [active, setActive] = useState(-1)
  const quick = useRef(null)

  useGSAP(() => {
    quick.current = {
      x: gsap.quickTo(float.current, 'x', { duration: 0.7, ease: 'power3' }),
      y: gsap.quickTo(float.current, 'y', { duration: 0.7, ease: 'power3' }),
    }
    gsap.from('.o-row', {
      y: 50, autoAlpha: 0, stagger: 0.07, duration: 1.3,
      scrollTrigger: { trigger: '.o-list', start: 'top 85%' },
    })
  }, { scope: root })

  useGSAP(() => {
    gsap.to(float.current, { autoAlpha: active >= 0 ? 1 : 0, scale: active >= 0 ? 1 : 0.85, duration: 0.6, ease: 'expo.out' })
    if (active >= 0) gsap.fromTo(`.o-img-${active}`, { scale: 1.25 }, { scale: 1, duration: 1.2, ease: 'expo.out' })
  }, { scope: root, dependencies: [active] })

  const onMove = (e) => {
    const rect = root.current.getBoundingClientRect()
    quick.current?.x(e.clientX - rect.left)
    quick.current?.y(e.clientY - rect.top)
  }

  return (
    <section id="occasions" ref={root} onMouseMove={onMove} className="relative bg-ivory px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 grid gap-8 md:mb-20 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow mb-6 text-gold-deep">Occasions</p>
            <RevealText className="display text-[clamp(2.8rem,6vw,5.6rem)] text-ink">
              For every <em className="text-maroon">milestone.</em>
            </RevealText>
          </div>
          <p className="max-w-md text-stone md:justify-self-end">
            From the first ring to the hundredth guest, and from boardroom dinners to blessings at home, each event is planned around the people it celebrates.
          </p>
        </div>

        <ul className="o-list border-t border-ink/15" onMouseLeave={() => setActive(-1)}>
          {OCCASIONS.map((o, i) => (
            <li
              key={o.name}
              onMouseEnter={() => setActive(i)}
              className="o-row group relative border-b border-ink/15"
            >
              <div className="relative z-10 grid grid-cols-12 items-center gap-4 py-7 md:py-9">
                <span className="col-span-2 text-xs text-gold-deep md:col-span-1">0{i + 1}</span>
                <h3 className={`col-span-10 font-serif text-[clamp(1.8rem,4vw,3.6rem)] leading-none font-light transition-all duration-700 ease-[var(--ease-luxe)] md:col-span-6 ${active === i ? 'translate-x-4 text-maroon italic' : 'text-ink'}`}>
                  {o.name}
                </h3>
                <p className="col-span-7 col-start-3 text-sm text-stone md:col-span-3 md:col-start-auto">{o.detail}</p>
                <p className="eyebrow col-span-3 text-right text-ink/60 md:col-span-2">{o.venue}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div
        ref={float}
        className="pointer-events-none invisible absolute top-0 left-0 z-20 hidden h-[340px] w-[270px] overflow-hidden md:block"
        style={{ marginLeft: -135, marginTop: -170 }}
      >
        {OCCASIONS.map((o, i) => (
          <img
            key={o.name}
            src={o.img}
            alt=""
            className={`o-img-${i} absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${active === i ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>
    </section>
  )
}
