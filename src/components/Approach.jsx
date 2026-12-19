import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { RevealText, ParallaxImage } from './Reveal'

const STEPS = [
  { t: 'A private walkthrough', d: 'Visit Aum and Aura at a time that suits you. We will show you how the light moves, how the room can flow and what is possible.' },
  { t: 'Curated together', d: 'Layout, décor, menu and tasting, shaped around your occasion with a single, dedicated point of contact.' },
  { t: 'Hosted with care', d: 'On the day, our team takes care of the details so that you can be present with your guests.' },
  { t: 'Remembered fondly', d: 'Our measure of success is simple: an event your family speaks about for years to come.' },
]

export default function Approach() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.fromTo('.a-line', { scaleY: 0 }, {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '.a-steps', start: 'top 65%', end: 'bottom 65%', scrub: true },
    })
    gsap.utils.toArray('.a-step').forEach((s) => {
      gsap.from(s, { autoAlpha: 0.15, x: 30, duration: 1.2, scrollTrigger: { trigger: s, start: 'top 70%' } })
      gsap.fromTo(s.querySelector('.a-dot'), { scale: 0 }, { scale: 1, duration: 0.8, ease: 'back.out(3)', scrollTrigger: { trigger: s, start: 'top 65%' } })
    })
  }, { scope: root })

  return (
    <section ref={root} className="bg-sand px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-12 lg:gap-24">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow mb-6 text-gold-deep">Hospitality</p>
            <RevealText className="display text-[clamp(2.8rem,5.5vw,5.2rem)] text-ink">
              Personal, <em className="text-maroon">by design.</em>
            </RevealText>
            <p className="mt-8 max-w-md leading-relaxed text-stone">
              We host a considered number of events, so each one receives the attention it deserves. Beautiful spaces matter, but it is the hospitality within them that guests remember.
            </p>
            <ParallaxImage src="/images/table-florals.jpg" alt="A carefully dressed table with fresh florals and glassware" className="mt-12 hidden aspect-[5/4] lg:block" amount={8} />
          </div>
        </div>

        <div className="a-steps relative lg:col-span-7">
          <div className="absolute top-2 bottom-2 left-[7px] w-px bg-ink/15">
            <div className="a-line h-full w-full origin-top bg-gold-deep" />
          </div>
          <ol className="space-y-20 md:space-y-28">
            {STEPS.map((s, i) => (
              <li key={s.t} className="a-step relative pl-14 md:pl-20">
                <span className="a-dot absolute top-3 left-0 h-[15px] w-[15px] rotate-45 border border-gold-deep bg-sand" />
                <span className="font-serif text-7xl font-light text-gold-deep/40 md:text-8xl">0{i + 1}</span>
                <h3 className="mt-2 font-serif text-4xl text-ink md:text-5xl">{s.t}</h3>
                <p className="mt-4 max-w-lg leading-relaxed text-stone">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
