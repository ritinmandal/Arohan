import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

const DISHES = [
  { img: '/images/food-dosa.jpg', no: '01', title: 'Live counters', text: 'Dosas, chaats and tawa specialities prepared in front of your guests, fresh to the plate.' },
  { img: '/images/food-paneer.jpg', no: '02', title: 'From the tandoor', text: 'Smoky paneer, vegetables and breads from a kitchen that has only ever known vegetarian fare.' },
  { img: '/images/food-samosa.jpg', no: '03', title: 'Thoughtful beginnings', text: 'Passed hors d’oeuvres and familiar favourites, plated with restraint and served warm.' },
  { img: '/images/food-idli.jpg', no: '04', title: 'Regional tables', text: 'Menus that travel across India, shaped around your family, your guests and your traditions.' },
  { img: '/images/food-buffet.jpg', no: '05', title: 'The grand spread', text: 'Generous, beautifully arranged buffets that remain as considered at the last serving as the first.' },
]

const PROMISES = [
  { t: 'Exclusively vegetarian', d: 'Both venues, every event, without exception.' },
  { t: 'Dedicated kitchens', d: 'Each venue has its own kitchen, used only for vegetarian cooking.' },
  { t: 'Menus made with you', d: 'Tastings and curation to suit your occasion and your guests.' },
]

export default function Cuisine() {
  const root = useRef(null)
  const track = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const distance = () => track.current.scrollWidth - window.innerWidth
      const scroller = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
      gsap.utils.toArray('.c-card img').forEach((img) => {
        gsap.fromTo(img, { xPercent: -10 }, {
          xPercent: 10, ease: 'none',
          scrollTrigger: { trigger: img.parentElement, containerAnimation: scroller, start: 'left right', end: 'right left', scrub: true },
        })
      })
      gsap.to('.c-progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, scrub: true } })
    })
    mm.add('(max-width: 1023px)', () => {
      gsap.utils.toArray('.c-card').forEach((c) => gsap.from(c, { y: 60, autoAlpha: 0, scrollTrigger: { trigger: c, start: 'top 88%' } }))
    })
    gsap.from('.c-intro > *', { y: 40, autoAlpha: 0, stagger: 0.12, scrollTrigger: { trigger: root.current, start: 'top 70%' } })
  }, { scope: root })

  return (
    <section id="cuisine" ref={root} className="velvet relative overflow-hidden text-ivory lg:h-screen">
      <div ref={track} className="flex flex-col gap-16 px-5 py-28 md:px-10 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-14 lg:py-0 lg:pr-[10vw]">
        <div className="c-intro flex shrink-0 flex-col justify-center lg:w-[38vw] lg:pr-10">
          <p className="eyebrow mb-6 text-gold">The Arohan Table</p>
          <h2 className="display text-[clamp(2.8rem,5.5vw,5.4rem)]">
            A conscious <em className="gold-text">table.</em>
          </h2>
          <p className="mt-8 max-w-md leading-relaxed text-ivory/70">
            Both Aum and Aura are exclusively vegetarian, by choice and by conviction. It allows our kitchens to focus on one thing and to do it exceptionally well: food that is fresh, generous and made with care.
          </p>
          <ul className="mt-10 space-y-5 border-t border-ivory/15 pt-8">
            {PROMISES.map((p) => (
              <li key={p.t} className="flex gap-4">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                <div>
                  <p className="font-serif text-xl">{p.t}</p>
                  <p className="text-sm text-ivory/55">{p.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {DISHES.map((d, i) => (
          <article key={d.title} className={`c-card shrink-0 lg:w-[min(30vw,46vh)] ${i % 2 ? 'lg:mt-24' : 'lg:-mt-16'}`}>
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src={d.img} alt={d.title} loading="lazy" className="absolute inset-0 h-full w-full scale-125 object-cover" />
            </div>
            <div className="mt-6 flex gap-5">
              <span className="pt-1.5 text-xs text-gold">{d.no}</span>
              <div>
                <h3 className="font-serif text-3xl">{d.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory/60">{d.text}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="absolute inset-x-10 bottom-10 hidden h-px bg-ivory/10 lg:block">
        <div className="c-progress h-full origin-left scale-x-0 bg-gold" />
      </div>
    </section>
  )
}
