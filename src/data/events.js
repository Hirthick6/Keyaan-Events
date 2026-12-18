// ============================================================
// EVENT CATEGORIES DATA — Keyaan Events (UK)
// ============================================================

export const eventCategories = [
  {
    id: 'weddings',
    title: 'Weddings',
    tagline: 'Where Forever Begins',
    description:
      'From historic British church weddings and cathedral aisles to countryside manor celebrations and romantic estate grounds, we chronicle every unrepeatable chapter of your wedding day with timeless elegance.',
    heroImage: '/images/photographys/wedding-photography/1.jpg',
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
      'We capture the complete birthday experience across curated celebration venues — from children’s joyful cake-cutting and balloon wonderlands to distinguished adult milestone jubilees.',
    heroImage: '/images/birthday_01.png',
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
    heroImage: '/images/photographys/engagement-photography/1.jpg',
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
    heroImage: '/images/photographys/baby-newborn-photography/1.jpg',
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
    tagline: 'Christmas Holiday Magic & Halloween Autumn Wonders',
    description:
      'Authentic seasonal festival photography — from the glowing lights of winter Christmas markets and decorated trees to atmospheric autumn pumpkin patches and Halloween festivals.',
    heroImage: '/images/photographys/festival-cultural-celebrations/1.jpg',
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
    heroImage: '/images/corporate-img-1.jpg',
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
