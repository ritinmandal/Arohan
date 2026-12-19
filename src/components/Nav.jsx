import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { scrollTo, lockScroll } from '../lib/smooth'
import { NAV, CONTACT } from '../config'
import { Logo } from './Logo'

export default function Nav({ ready }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const bar = useRef(null)
  const menu = useRef(null)
  const tl = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useGSAP(() => {
    if (ready) gsap.fromTo(bar.current, { yPercent: -100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.4, delay: 0.9 })
  }, { dependencies: [ready] })

  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true })
      .set(menu.current, { display: 'flex' })
      .fromTo(menu.current, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1, ease: 'expo.inOut' })
      .from('.m-link', { yPercent: 110, stagger: 0.06, duration: 1 }, '-=0.45')
      .from('.m-foot', { autoAlpha: 0, y: 20, duration: 0.8 }, '-=0.7')
  }, { scope: menu })

  useEffect(() => {
    if (!tl.current) return
    if (open) tl.current.timeScale(1).play()
    else tl.current.timeScale(1.6).reverse()
    lockScroll(open)
  }, [open])

  const go = (href) => (e) => {
    e.preventDefault()
    const wasOpen = open
    setOpen(false)
    setTimeout(() => scrollTo(href), wasOpen ? 450 : 0)
  }

  return (
    <>
      <header
        ref={bar}
        className={`invisible fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,padding] duration-700 ${
          scrolled && !open ? 'bg-velvet/85 py-3 backdrop-blur-md' : 'bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 md:px-10">
          <a href="#top" onClick={go('#top')} aria-label="Arohan home"><Logo /></a>
          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={go(n.href)} className="link-u eyebrow !tracking-[0.28em] text-ivory/80 transition-colors hover:text-gold">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <a href="#visit" onClick={go('#visit')} className="btn btn-line hidden !px-5 !py-3 text-ivory sm:inline-flex">Plan a Visit</a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden"
            >
              <span className={`h-px w-7 bg-ivory transition-transform duration-500 ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
              <span className={`h-px w-7 bg-ivory transition-transform duration-500 ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      <div ref={menu} className="velvet fixed inset-0 z-40 hidden flex-col justify-between px-6 pt-28 pb-10 lg:hidden">
        <nav className="flex flex-col gap-2">
          {NAV.map((n, i) => (
            <div key={n.href} className="overflow-hidden">
              <a href={n.href} onClick={go(n.href)} className="m-link flex items-baseline gap-4 font-serif text-5xl text-ivory">
                <span className="font-sans text-xs text-gold">0{i + 1}</span>{n.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="m-foot space-y-2 text-sm text-ivory/70">
          <p className="eyebrow text-gold">Andheri West, Mumbai</p>
          <a href={CONTACT.phoneHref} className="block">{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`} className="block">{CONTACT.email}</a>
        </div>
      </div>
    </>
  )
}
