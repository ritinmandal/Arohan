import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../lib/gsap'

// Masked line-by-line reveal for headings, triggered on scroll.
export function RevealText({ as: Tag = 'h2', children, className = '', delay = 0, start = 'top 85%' }) {
  const ref = useRef(null)
  useGSAP(() => {
    const split = SplitText.create(ref.current, { type: 'lines', mask: 'lines', linesClass: 'pb-[0.08em]' })
    gsap.from(split.lines, {
      yPercent: 110,
      duration: 1.5,
      stagger: 0.09,
      delay,
      scrollTrigger: { trigger: ref.current, start },
    })
    return () => split.revert()
  }, { scope: ref })
  return <Tag ref={ref} className={className}>{children}</Tag>
}

// Fade-and-rise for any block of content.
export function Reveal({ children, className = '', y = 40, delay = 0, stagger = 0, start = 'top 88%', as: Tag = 'div' }) {
  const ref = useRef(null)
  useGSAP(() => {
    const targets = stagger ? ref.current.children : ref.current
    gsap.from(targets, {
      y,
      autoAlpha: 0,
      duration: 1.6,
      delay,
      stagger,
      scrollTrigger: { trigger: ref.current, start },
    })
  }, { scope: ref })
  return <Tag ref={ref} className={className}>{children}</Tag>
}

// Image inside a clipped frame: frame wipes open, image settles from a slight zoom, then drifts with scroll.
export function ParallaxImage({ src, alt, className = '', imgClassName = '', amount = 12, reveal = true }) {
  const ref = useRef(null)
  useGSAP(() => {
    const img = ref.current.querySelector('img')
    if (reveal) {
      gsap.fromTo(ref.current, { clipPath: 'inset(100% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.inOut',
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
      })
    }
    gsap.fromTo(img, { yPercent: -amount }, {
      yPercent: amount, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  }, { scope: ref })
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <img src={src} alt={alt} loading="lazy" className={`absolute inset-0 h-full w-full object-cover scale-[1.3] ${imgClassName}`} />
    </div>
  )
}
