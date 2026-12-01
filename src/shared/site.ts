export type Page = 'home' | 'about' | 'terms' | 'privacy'

export type NavTarget = { page: Page; section?: string }

export type NavItem = { label: string; target: NavTarget; id: string }

/** Top navigation, starting from Home (the hero). */
export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', target: { page: 'home', section: 'home' } },
  { id: 'product', label: 'Product', target: { page: 'home', section: 'product' } },
  { id: 'how', label: 'How it works', target: { page: 'home', section: 'how' } },
  { id: 'pricing', label: 'Pricing', target: { page: 'home', section: 'pricing' } },
  { id: 'about', label: 'About', target: { page: 'about' } },
  { id: 'contact', label: 'Contact', target: { page: 'home', section: 'contact' } },
]

export const COMPANY = {
  brand: 'Merdnsno',
  name: 'Merdnsno Technologies',
  domain: 'merdnsno.com',
  email: 'hello@merdnsno.com',
  founder: 'Iniya Raveendran',
  founded: '26 February 2024',
  entities: [
    {
      country: 'Sri Lanka',
      label: 'Headquarters',
      legal: 'Merdnsno Technologies (Pvt) Ltd',
      address: ['No. 46, Park Road', 'Colombo 05, Sri Lanka, 00500'],
      phone: '+94 11 046 0291',
      map: 'https://maps.google.com/maps?q=Park%20Road%20Colombo%2005%20Sri%20Lanka&z=15&output=embed',
    },
    {
      country: 'United States',
      label: 'US office',
      legal: 'Merdnsno Technologies Inc.',
      address: ['633 West Fifth Street', 'Los Angeles, CA 90071, USA'],
      phone: '+1 213 113 0291',
      map: 'https://maps.google.com/maps?q=633%20West%20Fifth%20Street%20Los%20Angeles%20CA%2090071&z=15&output=embed',
    },
  ],
}

export const IMAGES = {
  store: 'https://cdn.magicpatterns.com/patterns/generated-images/295cd3c7-49e1-40f3-8e3e-d2d2e12c9ef0.jpg',
  founder: 'https://cdn.magicpatterns.com/patterns/generated-images/2ac38d18-d3a0-4a9c-9dad-b32a2498f3cb.jpg',
  cto: 'https://cdn.magicpatterns.com/patterns/generated-images/2f7897c7-ab87-4e81-a7a1-3ddd6090d3ca.jpg',
  productLead: 'https://cdn.magicpatterns.com/patterns/generated-images/57ed0447-0427-40a7-8b5b-1fdb5a6ca386.jpg',
  dataLead: 'https://cdn.magicpatterns.com/patterns/generated-images/cbac5320-c171-4e8c-87ed-fb66f5c68f5f.jpg',
}

/** Smoothly scroll to a section on the current page. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - (id === 'home' ? 0 : 72)
  window.scrollTo({ top, behavior: 'smooth' })
}
