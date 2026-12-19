import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

// A quiet gold ring that trails the pointer and swells over interactive elements. Fine pointers only.
export default function Cursor() {
  const ring = useRef(null)
  const dot = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    gsap.set([ring.current, dot.current], { xPercent: -50, yPercent: -50, autoAlpha: 0 })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.6, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.6, ease: 'power3' })
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.15 })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.15 })

    const move = (e) => {
      gsap.to([ring.current, dot.current], { autoAlpha: 1, duration: 0.3, overwrite: 'auto' })
      rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY)
    }
    const over = (e) => {
      const hot = e.target.closest('a, button, select, input, textarea, label')
      gsap.to(ring.current, { scale: hot ? 1.8 : 1, backgroundColor: hot ? 'rgba(201,163,95,0.15)' : 'rgba(201,163,95,0)', duration: 0.5 })
    }
    const leave = () => gsap.to([ring.current, dot.current], { autoAlpha: 0, duration: 0.3 })

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    document.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      document.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <>
      <div ref={ring} className="pointer-events-none fixed top-0 left-0 z-[90] h-9 w-9 rounded-full border border-gold/80" />
      <div ref={dot} className="pointer-events-none fixed top-0 left-0 z-[90] h-1.5 w-1.5 rounded-full bg-gold" />
    </>
  )
}
