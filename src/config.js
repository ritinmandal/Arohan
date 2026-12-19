const tel = (n) => ({ label: `+91 ${n.slice(0, 5)} ${n.slice(5)}`, href: `tel:+91${n}` })

const BOOKING = ['9167999971', '9167999972'].map(tel)
const SALES = ['9152999971', '9152999972'].map(tel)

// Replace the remaining placeholders (WhatsApp, Instagram) with Arohan's real details before going live.
export const CONTACT = {
  phone: BOOKING[0].label,
  phoneHref: BOOKING[0].href,
  booking: BOOKING,
  sales: SALES,
  whatsapp: '910000000000',
  email: 'bookings@arohanbanquets.com',
  instagram: 'https://instagram.com/',
  address: ['Arohan Banquets & Hospitality', 'Andheri West', 'Mumbai, Maharashtra'],
  mapsHref: 'https://maps.google.com/?q=Andheri+West+Mumbai',
}

export const NAV = [
  { label: 'Aum', href: '#aum' },
  { label: 'Aura', href: '#aura' },
  { label: 'Spaces', href: '#layouts' },
  { label: 'Cuisine', href: '#cuisine' },
  { label: 'Occasions', href: '#occasions' },
  { label: 'Visit', href: '#visit' },
]
