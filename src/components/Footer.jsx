import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { scrollTo } from '../lib/smooth'
import { CONTACT, NAV } from '../config'
import { LogoMark } from './Logo'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.from('.f-letter', {
      yPercent: 100, stagger: 0.05, duration: 1.6,
      scrollTrigger: { trigger: '.f-word', start: 'top 95%' },
    })
    gsap.from('.f-mark', { y: 40, autoAlpha: 0, duration: 1.6, scrollTrigger: { trigger: root.current, start: 'top 80%' } })
  }, { scope: root })

  const go = (href) => (e) => { e.preventDefault(); scrollTo(href) }

  return (
    <footer ref={root} className="velvet relative overflow-hidden px-5 pt-24 pb-8 text-ivory md:px-10 md:pt-32">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <LogoMark className="f-mark w-24" />
            <p className="mt-8 max-w-sm font-serif text-3xl leading-snug font-light">
              Two distinctive spaces, each with its own character, for celebrations of every scale.
            </p>
          </div>
          <div className="md:col-span-2 md:col-start-6">
            <p className="eyebrow mb-6 text-gold">Explore</p>
            <ul className="space-y-3 text-ivory/70">
              {NAV.map((n) => <li key={n.href}><a href={n.href} onClick={go(n.href)} className="link-u hover:text-ivory">{n.label}</a></li>)}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow mb-6 text-gold">Contact</p>
            <ul className="space-y-3 text-ivory/70">
              {CONTACT.booking.map((p) => <li key={p.href}><a href={p.href} className="link-u hover:text-ivory">{p.label}</a> <span className="text-ivory/40">· Bookings</span></li>)}
              {CONTACT.sales.map((p) => <li key={p.href}><a href={p.href} className="link-u hover:text-ivory">{p.label}</a> <span className="text-ivory/40">· Sales</span></li>)}
              <li><a href={`mailto:${CONTACT.email}`} className="link-u break-all hover:text-ivory">{CONTACT.email}</a></li>
              <li><a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="link-u hover:text-ivory">Instagram</a></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow mb-6 text-gold">Address</p>
            <address className="space-y-1 text-ivory/70 not-italic">
              {CONTACT.address.map((l) => <span key={l} className="block">{l}</span>)}
            </address>
          </div>
        </div>

        <div className="f-word mt-24 flex justify-between overflow-hidden font-serif text-[clamp(4.5rem,19vw,19rem)] leading-[0.85] font-light select-none" aria-hidden="true">
          {'AROHAN'.split('').map((l, i) => <span key={i} className="f-letter gold-text inline-block">{l}</span>)}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-ivory/10 pt-8 text-xs tracking-wider text-ivory/45 md:flex-row">
          <p>© {YEAR} Arohan Banquets &amp; Hospitality. All rights reserved.</p>
          <p>Aum · Aura · Andheri West, Mumbai · Exclusively vegetarian</p>
        </div>
      </div>
    </footer>
  )
}
