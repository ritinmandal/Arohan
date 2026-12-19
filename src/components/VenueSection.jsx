import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { scrollTo } from '../lib/smooth'
import { Reveal, ParallaxImage } from './Reveal'

export default function VenueSection({ id, dark, no, name, area, meaning, tagline, intro, usps, idealFor, images, Plan, planCaption }) {
  const root = useRef(null)

  useGSAP(() => {
    gsap.from('.vs-letter', {
      yPercent: 105, stagger: 0.08, duration: 1.6,
      scrollTrigger: { trigger: '.vs-name', start: 'top 85%' },
    })
    gsap.to('.vs-name', {
      xPercent: dark ? -6 : 6, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
    })
    gsap.from('.vs-usp', {
      y: 30, autoAlpha: 0, stagger: 0.1, duration: 1.2,
      scrollTrigger: { trigger: '.vs-usps', start: 'top 85%' },
    })
    gsap.from('.vs-rule', {
      scaleX: 0, transformOrigin: 'left', stagger: 0.1, duration: 1.6, ease: 'expo.inOut',
      scrollTrigger: { trigger: '.vs-usps', start: 'top 85%' },
    })
  }, { scope: root })

  const text = dark ? 'text-ivory' : 'text-ink'
  const muted = dark ? 'text-ivory/65' : 'text-stone'
  const rule = dark ? 'bg-ivory/15' : 'bg-ink/15'
  const accent = dark ? 'text-gold' : 'text-gold-deep'

  return (
    <section id={id} ref={root} className={`relative overflow-hidden px-5 py-28 md:px-10 md:py-40 ${dark ? 'velvet' : 'bg-sand'} ${text}`}>
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className={`eyebrow ${accent}`}>Venue {no} · {area} sq. ft.</p>
          <p className={`eyebrow ${muted}`}>{meaning}</p>
        </div>

        <h2 className="vs-name display mt-6 flex overflow-hidden text-[clamp(7rem,26vw,24rem)] leading-[0.82]" aria-label={name}>
          {name.split('').map((l, i) => (
            <span key={i} aria-hidden="true" className={`vs-letter inline-block ${i === 0 ? '' : 'italic'} ${dark ? 'gold-text' : 'text-maroon'}`}>{l}</span>
          ))}
        </h2>

        <div className="mt-14 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-tight font-light italic">{tagline}</p>
              <p className={`mt-8 max-w-lg leading-relaxed ${muted}`}>{intro}</p>
            </Reveal>

            <ul className="vs-usps mt-14">
              {usps.map((u, i) => (
                <li key={u.t} className="vs-usp">
                  <div className={`vs-rule h-px ${rule}`} />
                  <div className="flex gap-6 py-6">
                    <span className={`pt-1 text-xs ${accent}`}>0{i + 1}</span>
                    <div>
                      <h3 className="font-serif text-2xl">{u.t}</h3>
                      <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{u.d}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className={`sticky top-28 border p-6 md:p-10 ${dark ? 'border-ivory/10 bg-wine/40' : 'border-ink/10 bg-ivory/60'}`}>
              <div className="mb-4 flex items-center justify-between">
                <span className={`eyebrow ${accent}`}>Plan study</span>
                <span className={`eyebrow ${muted}`}>{name}</span>
              </div>
              <Plan />
              <p className={`mt-4 text-sm ${muted}`}>{planCaption}</p>
            </div>
          </div>
        </div>

        <div className="mt-24 grid gap-6 md:mt-32 md:grid-cols-12">
          <ParallaxImage src={images[0].src} alt={images[0].alt} className="aspect-[16/10] md:col-span-8" />
          <div className="flex flex-col gap-6 md:col-span-4">
            <ParallaxImage src={images[1].src} alt={images[1].alt} className="aspect-[4/5] md:aspect-auto md:flex-1" />
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`eyebrow mb-6 ${accent}`}>Ideal for</p>
            <Reveal className="flex max-w-3xl flex-wrap gap-3" stagger={0.05} y={20}>
              {idealFor.map((o) => (
                <span key={o} className={`rounded-full border px-5 py-2.5 text-sm ${dark ? 'border-ivory/20' : 'border-ink/20'}`}>{o}</span>
              ))}
            </Reveal>
          </div>
          <a
            href="#visit"
            onClick={(e) => { e.preventDefault(); scrollTo('#visit') }}
            className={`btn shrink-0 ${dark ? 'btn-gold' : 'btn-line text-ink'}`}
          >
            Enquire for {name}
          </a>
        </div>
      </div>
    </section>
  )
}
