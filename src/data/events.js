// ============================================================
// EVENT CATEGORIES DATA — Keyaan Events (Chennai & Madurai, Tamil Nadu)
// ============================================================

export const eventCategories = [
  {
    id: 'weddings',
    title: 'Weddings',
    tagline: 'Where Forever Begins',
    description:
      'Traditional and contemporary wedding photography, capturing beautiful wedding ceremonies, sacred rituals, candid family moments, couple portraits, and unforgettable celebrations.',
    heroImage: '/images/optimized/wedding-photography/1.jpg',
    path: '/weddings',
    subcategories: [
      'British Church Weddings',
      'Countryside Manor Venues',
      'Vow & Ring Exchange',
      'Aisle Processional & Recessional',
      'Christian Ceremonies & Church Celebrations',
      'Romantic Couple Portraits',
      'Estate Grounds & Golden Hour',
      'Family Heirlooms & Candids',
    ],
  },
  {
    id: 'birthday',
    title: 'Birthday Celebrations',
    tagline: 'Every Birthday Deserves Its Own Story',
    description:
      'Creative birthday photography capturing cake-cutting ceremonies, decorations, joyful expressions, family gatherings, and memorable birthday celebrations.',
    heroImage: '/images/optimized/birthday-celebrations/1.jpg',
    path: '/birthday-photography',
    subcategories: [
      'Children’s Birthday Parties',
      'Cake-Cutting & Candle Blowing',
      'First Birthday & Cake Smash',
      'Private Garden & Hall Parties',
      'Adult Milestone Jubilees (30th, 50th, 60th, 80th)',
      'Party Styling & Dessert Tables',
      'Family Celebrations & Candids',
      'Unscripted Laughter & Entertainment',
    ],
  },
  {
    id: 'engagement',
    title: 'Engagement & Proposals',
    tagline: 'The Sacred Promise',
    description:
      'Surprise proposals in scenic parklands, historic estates, intimate ring ceremonies, and celebratory parties surrounded by close family and friends.',
    heroImage: '/images/optimized/engagement-photography/1.jpg',
    path: '/engagement',
    subcategories: [
      'Scenic Park Surprise Proposals',
      'Engagement Ring Macro Artistry',
      'Romantic Sunset Couple Sessions',
      'Family Engagement Banquets',
      'Ring Ceremonies & Blessings',
      'Candid Celebration Moments',
    ],
  },
  {
    id: 'baby-family',
    title: 'Baby & Family',
    tagline: 'Tiny Moments, Timeless Love',
    description:
      'Gentle newborn photography, milestone cake smashes, and natural lifestyle family portraits in blooming gardens, scenic parklands, and the cozy comfort of your home.',
    heroImage: '/images/optimized/baby-newborn-photography/1.jpg',
    path: '/baby-family',
    subcategories: [
      'Newborn Baby Portraits',
      'Parents & Baby Bonding',
      '6-Month Sitter Milestones',
      'First Birthday Cake Smash',
      'Lifestyle Portraits in Scenic Parks',
      'Multi-Generational Family Trees',
      'In-Home Lifestyle Moments',
    ],
  },

  {
    id: 'festivals',
    title: 'Festivals & Seasonal Celebrations',
    tagline: 'Traditional Festivals & Vibrant Culture',
    description:
      'Photography covering traditional festivals, cultural celebrations, community gatherings, seasonal events, and vibrant celebrations across Tamil Nadu.',
    heroImage: '/images/optimized/festival-cultural-celebrations/1.jpg',
    path: '/festivals',
    subcategories: [
      'Christmas Market Stalls & Winter Evenings',
      'Decorated Christmas Trees & Fairy Lights',
      'Holiday Hearth & Cozy Fireplace Moments',
      'Christmas Eve & Holiday Dinner Table Styling',
      'Autumn Pumpkin Patch Adventures',
      'Carved Jack-o’-Lanterns & Twilight Lighting',
      'Creative Children Halloween Costumes',
      'Seasonal Community Harvest Celebrations',
    ],
  },

  {
    id: 'corporate',
    title: 'Corporate & Summits',
    tagline: 'High-Impact Event Coverage',
    description:
      'Polished event photography for conferences, brand summits, panel discussions, and executive gatherings across premier venues and gala ballrooms.',
    heroImage: '/images/optimized/corporate-event-photography/1.jpg',
    path: '/corporate-events',
    subcategories: [
      'Conferences & Executive Summits',
      'Keynote Speakers',
      'Networking & Galas',
      'Executive Leadership Headshots',
    ],
  },
]

export const getCategoryById = (id) => eventCategories.find((c) => c.id === id)
export const getCategoryByPath = (path) => eventCategories.find((c) => c.path === path)
