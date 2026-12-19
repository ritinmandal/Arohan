import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { CONTACT } from '../config'
import { RevealText, Reveal } from './Reveal'

const OCCASIONS = ['Wedding', 'Engagement', 'Pre-wedding function', 'Birthday / Anniversary', 'Baby shower / Naming ceremony', 'Religious function', 'Corporate event', 'Other celebration']
const GUESTS = ['Up to 50', '50 – 150', '150 – 300', '300 +', 'Not sure yet']
const VENUES = ['Aum', 'Aura', 'Help me choose']

function Field({ label, children }) {
  return (
    <label className="group block">
      <span className="eyebrow !text-[0.62rem] text-stone transition-colors group-focus-within:text-maroon">{label}</span>
      {children}
    </label>
  )
}

const input = 'mt-3 w-full border-0 border-b border-ink/20 bg-transparent pb-3 font-serif text-2xl text-ink outline-none transition-colors placeholder:text-ink/25 focus:border-maroon'

export default function Enquiry() {
  const root = useRef(null)
  const [venue, setVenue] = useState('Help me choose')
  const [sent, setSent] = useState(null)

  useGSAP(() => {
    if (sent) gsap.from('.e-thanks > *', { y: 30, autoAlpha: 0, stagger: 0.1, duration: 1.2 })
  }, { scope: root, dependencies: [sent] })

  const submit = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const msg = [
      'Hello Arohan, I would like to plan a visit.',
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      d.email && `Email: ${d.email}`,
      `Occasion: ${d.occasion}`,
      `Venue: ${venue}`,
      d.date && `Preferred date: ${d.date}`,
      `Guests: ${d.guests}`,
      d.message && `Notes: ${d.message}`,
    ].filter(Boolean).join('\n')
    const subject = encodeURIComponent(`Venue visit enquiry – ${d.name}`)
    const body = encodeURIComponent(msg)
    setSent({
      name: d.name.split(' ')[0],
      href: `https://wa.me/${CONTACT.whatsapp}?text=${body}`,
      mail: `mailto:${CONTACT.email}?subject=${subject}&body=${body}`,
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}&su=${subject}&body=${body}`,
    })
  }

  return (
    <section id="visit" ref={root} className="bg-ivory px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-6 text-gold-deep">Plan a visit</p>
          <RevealText className="display text-[clamp(2.8rem,5.5vw,5.2rem)] text-ink">
            Begin with a <em className="text-maroon">walkthrough.</em>
          </RevealText>
          <Reveal className="mt-8 max-w-md leading-relaxed text-stone">
            The best way to know Aum and Aura is to stand in them. Share a few details and our team will be in touch to arrange a private visit at your convenience.
          </Reveal>

          <Reveal className="mt-14 grid gap-10 border-t border-ink/15 pt-10 sm:grid-cols-2" stagger={0.1} y={20}>
            <div>
              <p className="eyebrow !text-[0.62rem] text-gold-deep">Bookings</p>
              {CONTACT.booking.map((p) => <a key={p.href} href={p.href} className="link-u mt-3 block w-fit font-serif text-2xl text-ink">{p.label}</a>)}
            </div>
            <div>
              <p className="eyebrow !text-[0.62rem] text-gold-deep">Sales</p>
              {CONTACT.sales.map((p) => <a key={p.href} href={p.href} className="link-u mt-3 block w-fit font-serif text-2xl text-ink">{p.label}</a>)}
            </div>
            <div className="sm:col-span-2">
              <p className="eyebrow !text-[0.62rem] text-gold-deep">Write</p>
              <a href={`mailto:${CONTACT.email}`} className="link-u mt-3 inline-block font-serif text-xl break-all text-ink">{CONTACT.email}</a>
            </div>
            <div className="sm:col-span-2">
              <p className="eyebrow !text-[0.62rem] text-gold-deep">Visit</p>
              <a href={CONTACT.mapsHref} target="_blank" rel="noreferrer" className="mt-3 block font-serif text-2xl leading-snug text-ink">
                {CONTACT.address.map((l) => <span key={l} className="block">{l}</span>)}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="relative border border-ink/10 bg-white/50 p-6 sm:p-10 md:p-14">
            {sent ? (
              <div className="e-thanks flex min-h-[520px] flex-col justify-center">
                <p className="eyebrow text-gold-deep">Thank you</p>
                <h3 className="display mt-6 text-6xl text-ink">We look forward to welcoming you{sent.name ? `, ${sent.name}` : ''}.</h3>
                <p className="mt-6 max-w-md text-stone">Send your details to our team directly and we will confirm a visit shortly.</p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <a href={sent.href} target="_blank" rel="noreferrer" className="btn btn-gold">Send on WhatsApp</a>
                  <a href={sent.mail} className="btn btn-line text-ink">Send by email</a>
                  <a href={sent.gmail} target="_blank" rel="noreferrer" className="btn btn-line text-ink">Send via Gmail</a>
                </div>
                <button onClick={() => setSent(null)} className="eyebrow mt-10 self-start text-stone underline-offset-8 hover:underline">Edit details</button>
              </div>
            ) : (
              <form onSubmit={submit} className="grid gap-10 sm:grid-cols-2">
                <Field label="Your name">
                  <input required name="name" autoComplete="name" placeholder="Full name" className={input} />
                </Field>
                <Field label="Phone">
                  <input required name="phone" type="tel" autoComplete="tel" placeholder="+91" pattern="[0-9+\s-]{8,}" className={input} />
                </Field>
                <Field label="Email (optional)">
                  <input name="email" type="email" autoComplete="email" placeholder="you@example.com" className={input} />
                </Field>
                <Field label="Occasion">
                  <select required name="occasion" defaultValue="" className={`${input} cursor-pointer appearance-none`}>
                    <option value="" disabled>Select</option>
                    {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </Field>

                <div className="sm:col-span-2">
                  <span className="eyebrow !text-[0.62rem] text-stone">Venue</span>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {VENUES.map((v) => (
                      <button
                        type="button"
                        key={v}
                        onClick={() => setVenue(v)}
                        aria-pressed={venue === v}
                        className={`rounded-full border px-6 py-3 text-sm transition-all duration-500 ${venue === v ? 'border-maroon bg-maroon text-ivory' : 'border-ink/20 text-ink hover:border-ink/50'}`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <Field label="Preferred date">
                  <input name="date" type="date" className={input} />
                </Field>
                <Field label="Guests (approx.)">
                  <select required name="guests" defaultValue="" className={`${input} cursor-pointer appearance-none`}>
                    <option value="" disabled>Select</option>
                    {GUESTS.map((g) => <option key={g}>{g}</option>)}
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Anything we should know?">
                    <textarea name="message" rows="3" placeholder="Timings, traditions, ideas…" className={`${input} resize-none`} />
                  </Field>
                </div>
                <div className="flex flex-col gap-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-xs leading-relaxed text-stone">We respond to every enquiry personally, usually within one working day.</p>
                  <button type="submit" className="btn btn-gold justify-center">Request a visit</button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
