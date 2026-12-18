// ============================================================
// SITE CONFIGURATION — Keyaan Events (Chennai & Madurai, Tamil Nadu)
// ============================================================

export const siteConfig = {
  studioName: 'Keyaan Events',
  tagline: 'MAKING EVERY EVENT MEMORABLE',
  shortDescription: 'Event Management, LED Wall Services, Equipment Rentals & Multi-Camera Production',
  fullDescription:
    'Professional Event Management, LED Wall Services, Equipment Rentals & Multi-Camera Production Across Chennai, Madurai and Tamil Nadu.',
  phone: '7639785915',
  secondaryPhone: '9585753365',
  whatsapp: '917639785915',
  secondaryWhatsapp: '919585753365',
  email: 'keyaanevents@gmail.com',
  address: 'Chennai | Madurai | Tamil Nadu',
  operatingRegion: 'Available across Chennai, Madurai and all over Tamil Nadu',
  mapUrl: '#',
  foundedYear: 2019,
  photographerName: 'Keyaan Events',
  social: {
    instagram: 'https://www.instagram.com/keyaan_events/',
    facebook: '',
  },
  seo: {
    defaultTitle: 'Keyaan Events | Event Management, LED Wall & Multi-Camera Production — Chennai & Madurai',
    titleTemplate: '%s | Keyaan Events',
    defaultDescription:
      'Professional Event Management, LED Wall Rental, 360° Camera & Equipment Rentals, Wedding Photography, and Multi-Camera Reality Show Production in Chennai, Madurai & Tamil Nadu.',
    siteUrl: 'https://keyaanevents.in',
    ogImage: '/images/keyaan-led-banner.jpg',
  },
}

export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Photography',
    path: '/portfolio',
    children: [
      { label: 'Wedding Photography', path: '/weddings' },
      { label: 'Birthday Celebrations', path: '/birthday-photography' },
      { label: 'Engagement Photography', path: '/engagement' },
      { label: 'Anniversary Photography', path: '/anniversary' },
      { label: 'Baby & Newborn Photography', path: '/baby-family' },
      { label: 'Festival & Cultural Celebrations', path: '/festivals' },
      { label: 'Corporate Event Photography', path: '/corporate-events' },
      { label: 'Family Photography', path: '/family' },
      { label: 'Maternity Photography', path: '/maternity' },
      { label: 'Reels & Creative Video Shoots', path: '/reels-shoots' },
      { label: 'Model & Fashion Photography', path: '/model-photography' },
    ],
  },
  {
    label: 'Services',
    path: '/services/event-management',
    children: [
      { label: 'Event Management', path: '/services/event-management' },
      { label: 'LED Wall Services', path: '/services/led-wall' },
      { label: 'Live & Multi-Camera Production', path: '/services/live-production' },
      { label: 'Corporate Event Production', path: '/services/corporate-production' },
    ],
  },
  {
    label: 'Rentals',
    path: '/rentals',
    children: [
      { label: 'Flex Frame Rental', path: '/rentals#flex-frame' },
      { label: '360° Rotating Camera Rental', path: '/rentals#360-camera' },
      { label: 'Pyrotechnic Equipment Rental', path: '/rentals#pyrotechnics' },
      { label: 'Paper Blast / Confetti Rental', path: '/rentals#paper-blast' },
      { label: 'LED Wall Rental', path: '/rentals#led-wall' },
    ],
  },
  {
    label: 'More',
    path: '#more',
    children: [
      { label: 'Reality Shows', path: '/reality-shows' },
      { label: 'Client Testimonials', path: '/testimonials' },
      { label: 'Contact', path: '/contact' },
    ],
  },
]
