import { useEffect, useState } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { startSmoothScroll, lockScroll } from './lib/smooth'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Venues from './components/Venues'
import VenueSection from './components/VenueSection'
import { AumPlan, AuraPlan } from './components/Plans'
import Layouts from './components/Layouts'
import Cuisine from './components/Cuisine'
import Occasions from './components/Occasions'
import Approach from './components/Approach'
import Neighbourhood from './components/Neighbourhood'
import Enquiry from './components/Enquiry'
import Footer from './components/Footer'

const AUM = {
  id: 'aum',
  dark: true,
  no: '01',
  name: 'Aum',
  area: '7,000',
  meaning: 'Grand · Luminous · Open',
  tagline: 'Generous by nature, luminous by day.',
  intro: 'Aum is our grand hall: seven thousand square feet of completely pillarless space, washed in natural daylight from two sides. Nothing interrupts the view, the décor or the way your guests move through the evening.',
  usps: [
    { t: 'Completely pillarless', d: 'Every guest has a clear view of the stage, the mandap and each other.' },
    { t: 'Daylight from two sides', d: 'Natural light for day ceremonies, and photographs that glow without effort.' },
    { t: 'An open, uninterrupted floor', d: 'Total freedom for décor, seating and staging, from grand rounds to a central aisle.' },
    { t: 'A dedicated vegetarian kitchen', d: 'Exclusively vegetarian, with a kitchen devoted entirely to Aum.' },
  ],
  idealFor: ['Weddings', 'Receptions', 'Engagements', 'Pre-wedding functions', 'Large family celebrations', 'Religious functions', 'Corporate events'],
  images: [
    { src: '/images/aum-hall.jpg', alt: 'A grand banquet hall set with round tables' },
    { src: '/images/occ-wedding.jpg', alt: 'A joyful wedding celebration' },
  ],
  Plan: AumPlan,
  planCaption: 'Scroll to see the hall clear and the light arrive. An illustration, not to scale.',
}

const AURA = {
  id: 'aura',
  dark: false,
  no: '02',
  name: 'Aura',
  area: '2,500',
  meaning: 'Intimate · Proportioned · Versatile',
  tagline: 'Perfectly proportioned for the people who matter most.',
  intro: 'Aura is our intimate salon: a perfectly rectangular, pillarless room of two and a half thousand square feet. Its clean proportions make it remarkably easy to transform, from a candlelit dinner to a joyful baby shower.',
  usps: [
    { t: 'Completely pillarless', d: 'An uninterrupted room that feels open, even when full.' },
    { t: 'A perfect rectangle', d: 'Balanced proportions that make every layout look intentional.' },
    { t: 'Versatile by design', d: 'Easily customised for dinners, ceremonies, soirées and presentations.' },
    { t: 'Its own vegetarian kitchen', d: 'A dedicated kitchen, so Aura’s guests are served fresh and unhurried.' },
  ],
  idealFor: ['Intimate weddings', 'Engagements', 'Birthdays', 'Anniversaries', 'Baby showers', 'Private celebrations', 'Corporate gatherings'],
  images: [
    { src: '/images/aura-table.jpg', alt: 'An elegant, softly lit dining setup in ivory' },
    { src: '/images/occ-florals.jpg', alt: 'Fresh florals draped over a ceremony arch' },
  ],
  Plan: AuraPlan,
  planCaption: 'One rectangle, endless arrangements. An illustration, not to scale.',
}

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    startSmoothScroll()
    lockScroll(true)
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  const onLoaded = () => {
    lockScroll(false)
    setReady(true)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }

  return (
    <div className="grain">
      <Preloader onDone={onLoaded} />
      <Cursor />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Manifesto />
        <Venues />
        <VenueSection {...AUM} />
        <VenueSection {...AURA} />
        <Layouts />
        <Cuisine />
        <Occasions />
        <Approach />
        <Neighbourhood />
        <Enquiry />
      </main>
      <Footer />
    </div>
  )
}
