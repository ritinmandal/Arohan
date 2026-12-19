import mark from '../assets/logo-mark.png'

export function LogoMark({ className = '' }) {
  return <img src={mark} alt="" aria-hidden="true" className={`select-none ${className}`} draggable="false" />
}

export function Logo({ className = '', sub = true }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className="h-7 w-auto md:h-8" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.35rem] tracking-[0.32em] text-ivory">AROHAN</span>
        {sub && <span className="mt-1 text-[0.5rem] tracking-[0.42em] text-gold/80 uppercase">Banquets &amp; Hospitality</span>}
      </span>
    </span>
  )
}
