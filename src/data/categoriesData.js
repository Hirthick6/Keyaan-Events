// ============================================================
// PHOTOGRAPHY CATEGORIES DATA — Keyaan Events
// Luxury editorial portfolio data with 12 distinct categories.
// Each collection features:
// - Numbered badge (e.g. "01 — THE SACRED COVENANT")
// - Category headline & rich editorial introduction
// - Key moments & services included
// - Direct service route and booking inquiry route
// - 6 curated cards matching the reference image layout
// ============================================================

export const photographyCategories = [
  // 1. WEDDING PHOTOGRAPHY
  {
    id: 'weddings',
    slug: 'weddings',
    categoryNumber: '01',
    name: 'Wedding Photography',
    heroBadge: '01 — WEDDING PHOTOGRAPHY & CELEBRATIONS',
    headline: 'Wedding Photography & Celebrations',
    subheadline: 'We chronicle every chapter of your Tamil wedding celebration with reverence, artistry, and authentic presence.',
    heroImage: '/images/optimized/wedding-photography/1.jpg',
    introduction:
      'Every wedding is an unrepeatable tapestry of sacred traditions and quiet emotions. From traditional South Indian muhurtham ceremonies and flower-draped mandapams to grand evening receptions across Chennai, Madurai, and Tamil Nadu, our documentary approach captures joyful family moments, silk saree details, and timeless couple portraits with fine-art mastery.',
    serviceRoute: '/weddings',
    enquiryType: 'wedding',
    ctaText: 'Explore Wedding Photography',
    enquireCtaText: 'Enquire About Wedding Photography',
    momentsIncluded: [
      'Traditional Tamil Wedding Ceremonies & Muhurtham',
      'Thaali Tying & Garland Exchange Rituals',
      'South Indian Bridal & Groom Portraits',
      'Grand Mandapam & Floral Stage Decor',
      'Golden-Hour Newlywed Couple Portraits',
      'Wedding Reception & Stage Celebrations',
      'Candid Emotions & Family Warmth',
      'Multigenerational Family Heirloom Portraits',
    ],
    cards: [
      {
        num: '01',
        title: 'Tamil Wedding Muhurtham',
        desc: 'The couple and family share the joyful, traditional rituals of a Tamil wedding ceremony.',
        image: '/images/optimized/wedding-photography/2.jpg',
        alt: 'Tamil wedding couple and family during ceremony',
      },
      {
        num: '02',
        title: 'Blessings During the Wedding Rituals',
        desc: 'A candid moment as family members shower the bride with blessings during the wedding celebration.',
        image: '/images/optimized/wedding-photography/3.jpg',
        alt: 'Bride receiving family blessings during Tamil wedding rituals',
      },
      {
        num: '03',
        title: 'Newlyweds & Garland Ceremony',
        desc: 'A close, joyful portrait of the newly married couple surrounded by family and traditional garlands.',
        image: '/images/optimized/wedding-photography/4.jpg',
        alt: 'Newly married Tamil couple with flower garlands',
      },
      {
        num: '04',
        title: 'Wedding Garland Exchange',
        desc: 'The bride and groom exchange garlands beneath a beautifully decorated wedding stage.',
        image: '/images/optimized/wedding-photography/5.jpg',
        alt: 'Tamil bride and groom exchanging garlands on decorated stage',
      },
      {
        num: '05',
        title: 'A Couple Portrait to Remember',
        desc: 'A relaxed portrait of the newlyweds together, preserving their wedding-day happiness.',
        image: '/images/optimized/wedding-photography/6.jpg',
        alt: 'Tamil newlywed couple portrait',
      },
      {
        num: '06',
        title: 'Family & Wedding Celebration',
        desc: 'The couple celebrates with loved ones in this warm, candid wedding photograph.',
        image: '/images/optimized/wedding-photography/7.jpg',
        alt: 'Tamil wedding couple celebrating with family',
      },
    ],
  },

  // 2. BIRTHDAY CELEBRATIONS
  {
    id: 'birthdays',
    slug: 'birthday-photography',
    categoryNumber: '02',
    name: 'Birthday Celebrations',
    heroBadge: '02 — JOYFUL MILESTONES',
    headline: 'Unscripted Laughter, Sweet Details & Milestones',
    subheadline: 'Every birthday marks a chapter of pure wonder — from first candle wishes to grand milestone jubilees.',
    heroImage: '/images/optimized/birthday-celebrations/1.jpg',
    introduction:
      'We believe birthdays are filled with precious little stories beyond the cake cutting: the wide-eyed wonder of a child discovering their balloon arch, the secret laughter between best friends, and the heartfelt toasts of multi-generational family jubilees. We provide vibrant, unobtrusive event storytelling across Chennai, Madurai, and Tamil Nadu.',
    serviceRoute: '/birthday-photography',
    enquiryType: 'birthday',
    ctaText: 'Explore Birthday Celebrations',
    enquireCtaText: 'Enquire About Birthday Photography',
    momentsIncluded: [
      'Children’s Themed Parties & Balloon Wonderlands',
      'Artisanal Birthday Cake & Sweet Table Styling',
      'First Birthday Cake Smash Sessions',
      'The Milestone Candle-Blowing Moment',
      'Adult Milestone Jubilees (30th, 50th, 60th, 80th)',
      'Party Games, Magic Shows & Entertainment',
      'Candid Guest Connections & Laughter',
      'Flattering Multigenerational Group Portraits',
    ],
    cards: [
      {
        num: '01',
        title: 'A Little One’s Birthday Portrait',
        desc: 'A joyful portrait of a young child surrounded by colourful birthday decorations.',
        image: '/images/optimized/birthday-celebrations/2.jpg',
        alt: 'Child celebrating a birthday with colourful decorations',
      },
      {
        num: '02',
        title: 'Candles, Cake & Celebration',
        desc: 'A bright birthday moment centred on the cake, candles, and shared excitement.',
        image: '/images/optimized/birthday-celebrations/3.jpg',
        alt: 'Birthday cake and candle celebration',
      },
      {
        num: '03',
        title: 'First Birthday Memories',
        desc: 'A sweet first-birthday portrait capturing a child’s curiosity and the family celebration.',
        image: '/images/optimized/birthday-celebrations/4.jpg',
        alt: 'Child at a first birthday celebration',
      },
      {
        num: '04',
        title: 'Birthday Theme & Details',
        desc: 'Colourful party styling and personal details make this birthday celebration feel unique.',
        image: '/images/optimized/birthday-celebrations/5.jpg',
        alt: 'Birthday party theme and decorative details',
      },
      {
        num: '05',
        title: 'Family Together for the Birthday',
        desc: 'A family gathers to celebrate a birthday and make another happy memory together.',
        image: '/images/optimized/birthday-celebrations/6.jpg',
        alt: 'Family celebrating a birthday together',
      },
      {
        num: '06',
        title: 'Birthday Celebration & Cake',
        desc: 'A cheerful birthday setup with the cake and celebration details ready for a special milestone.',
        image: '/images/optimized/birthday-celebrations/1.jpg',
        alt: 'Birthday celebration with cake and decorations',
      },
    ],
  },

  // 3. ENGAGEMENT PHOTOGRAPHY
  {
    id: 'engagement',
    slug: 'engagement',
    categoryNumber: '03',
    name: 'Engagement Photography',
    heroBadge: '03 — THE SACRED PROMISE',
    headline: 'Romantic Vows, Golden Light & The Proposal',
    subheadline: 'Preserving the heartbeat of the question and the radiance of the answer before your wedding chapter begins.',
    heroImage: '/images/optimized/engagement-photography/1.jpg',
    introduction:
      'An engagement is the romantic prelude to your wedding day. Whether you are staging a discreet surprise proposal in picturesque parklands or celebrating with an intimate ring exchange and dinner party, we capture the nervous excitement, the tears of joy, and the golden-hour romance that marks your new journey together.',
    serviceRoute: '/engagement',
    enquiryType: 'engagement',
    ctaText: 'Explore Engagement Photography',
    enquireCtaText: 'Enquire About Engagement Photography',
    momentsIncluded: [
      'Discreet Surprise Proposal Planning & Coverage',
      'Engagement Ring Macro Artistry & Hand Details',
      'Golden-Hour Romantic Couple Sessions',
      'Historic Architecture & Botanical Gardens',
      'Pre-Wedding Concept Shoots',
      'Engagement Party Toasts & Banquets',
      'Celebratory Champagne Moments',
      'Intimate Family & Friends Introductions',
    ],
    cards: [
      {
        num: '01',
        title: 'Couple Portraits & Togetherness',
        desc: 'A relaxed portrait of the couple, focused on their connection and shared happiness.',
        image: '/images/optimized/engagement-photography/2.jpg',
        alt: 'Engagement couple portrait',
      },
      {
        num: '02',
        title: 'A Moment Between Two',
        desc: 'A candid engagement photograph that captures the couple sharing a quiet, happy moment.',
        image: '/images/optimized/engagement-photography/3.jpg',
        alt: 'Engaged couple sharing a candid moment',
      },
      {
        num: '03',
        title: 'Engagement Day Memories',
        desc: 'The couple’s celebration is documented with attention to their expressions and event details.',
        image: '/images/optimized/engagement-photography/4.jpg',
        alt: 'Couple at an engagement celebration',
      },
      {
        num: '04',
        title: 'Traditional Engagement Portrait',
        desc: 'A warm portrait of the couple during their engagement celebration with family nearby.',
        image: '/images/optimized/engagement-photography/5.jpg',
        alt: 'Traditional engagement couple portrait',
      },
      {
        num: '05',
        title: 'Beginning a New Journey',
        desc: 'A celebratory portrait preserving the joy and anticipation of the couple’s engagement.',
        image: '/images/optimized/engagement-photography/6.jpg',
        alt: 'Engaged couple portrait in Tamil Nadu',
      },
      {
        num: '06',
        title: 'Engagement Celebration',
        desc: 'A joyful couple portrait celebrating their engagement and the beginning of a new chapter.',
        image: '/images/optimized/engagement-photography/1.jpg',
        alt: 'Engaged couple celebrating together',
      },
    ],
  },


  // 5. BABY & NEWBORN PHOTOGRAPHY
  {
    id: 'baby-family',
    slug: 'baby-family',
    categoryNumber: '05',
    name: 'Baby & Newborn Photography',
    heroBadge: '05 — GENTLE BEGINNINGS',
    headline: 'Tiny Fingers, Soft Lullabies & Peaceful Wonder',
    subheadline: 'Unhurried, baby-led sessions designed to preserve the delicate innocence of your child’s very first days.',
    heroImage: '/images/optimized/baby-newborn-photography/1.jpg',
    introduction:
      'The early weeks and milestones of a newborn’s life pass in the blink of an eye. Our baby sessions are calm, safe, and completely baby-led. We take time for feeding breaks, cuddles, and quiet moments in soft natural light, creating timeless heirloom portraits of sleepy yawns, tiny curled toes, and parental skin-to-skin bonding.',
    serviceRoute: '/baby-family',
    enquiryType: 'baby-family',
    ctaText: 'Explore Baby & Newborn Photography',
    enquireCtaText: 'Enquire About Newborn Photography',
    momentsIncluded: [
      'Peaceful Newborn Slumber in Organic Linen Wraps',
      'Macro Perspectives: Tiny Eyelashes & Baby Toes',
      'Parent Skin-to-Skin Bonding & Forehead Nuzzles',
      'Six-Month Sitter Milestones & Curious Giggles',
      'First Birthday Cake Smash Sessions',
      'Sunlit Nursery In-Home Lifestyle Moments',
      'Older Sibling Introductions & Gentle Kisses',
      'Archival Soft-Toned Folio Heirloom Prints',
    ],
    cards: [
      {
        num: '01',
        title: 'Tiny Details & New Beginnings',
        desc: 'A close-up keepsake celebrating the tiny details families remember from a baby’s first days.',
        image: '/images/optimized/baby-newborn-photography/2.jpg',
        alt: 'Newborn baby detail portrait',
      },
      {
        num: '02',
        title: 'Sweet Baby Portrait',
        desc: 'A sweet portrait of the baby, photographed with a soft backdrop and careful composition.',
        image: '/images/optimized/baby-newborn-photography/3.jpg',
        alt: 'Baby portrait with soft decorative backdrop',
      },
      {
        num: '03',
        title: 'Baby’s First Milestones',
        desc: 'A bright, playful portrait capturing the baby’s personality and early milestones.',
        image: '/images/optimized/baby-newborn-photography/4.jpg',
        alt: 'Baby portrait capturing an early milestone',
      },
      {
        num: '04',
        title: 'A Tender Newborn Moment',
        desc: 'A tender portrait of the baby in a simple, softly lit setting.',
        image: '/images/optimized/baby-newborn-photography/5.jpg',
        alt: 'Tender newborn portrait',
      },
      {
        num: '05',
        title: 'Little One, Lasting Memory',
        desc: 'A warm baby portrait that preserves a fleeting moment from the family’s early days together.',
        image: '/images/optimized/baby-newborn-photography/6.jpg',
        alt: 'Baby portrait and family keepsake',
      },
      {
        num: '06',
        title: 'Peaceful Newborn Portrait',
        desc: 'A gentle, softly styled portrait that focuses on the newborn and the calm of the early days.',
        image: '/images/optimized/baby-newborn-photography/1.jpg',
        alt: 'Peaceful newborn baby portrait',
      },
    ],
  },

  // 6. FESTIVAL & CULTURAL CELEBRATIONS (Tamil Nadu)
  {
    id: 'festivals',
    slug: 'festivals',
    categoryNumber: '06',
    name: 'Festival & Cultural Celebrations',
    heroBadge: '05 — TAMIL NADU HERITAGE & FESTIVALS',
    headline: 'Tamil Nadu Temple Festivals, Cultural Heritage & Traditional Celebrations',
    subheadline: 'Capturing the vibrant traditions, spiritual celebrations, and cultural heritage of Tamil Nadu through authentic photography.',
    heroImage: '/images/optimized/festival-cultural-celebrations/1.jpg',
    introduction:
      'Experience the vibrant atmosphere of Tamil Nadu’s traditional temple festivals, featuring beautifully decorated temple streets, colourful processions, traditional musicians, Thavil and Nadaswaram performances, folk celebrations, devotional rituals, and community gatherings. We capture every cultural moment with authentic photography and cinematic storytelling.',
    serviceRoute: '/festivals',
    enquiryType: 'festivals',
    ctaText: 'Explore Festival Celebrations',
    enquireCtaText: 'Enquire About Festival Photography',
    momentsIncluded: [
      'Traditional Tamil Nadu Temple Festivals',
      'Kovil Thiruvizha & Temple Processions',
      'Chariot Festivals (Ther Thiruvizha)',
      'Traditional Music – Thavil & Nadaswaram',
      'Karagattam and Folk Dance Performances',
      'Village Festivals and Cultural Gatherings',
      'Traditional Decorations and Festive Celebrations',
      'Authentic Tamil Cultural Photography',
    ],
    cards: [
      {
        num: '01',
        title: 'Tradition, Colour & Community',
        desc: 'A vivid festival scene documenting the colours, people, and details of a community gathering.',
        image: '/images/optimized/festival-cultural-celebrations/2.jpg',
        alt: 'Tamil festival scene with colourful details',
      },
      {
        num: '02',
        title: 'Cultural Performance & Celebration',
        desc: 'A lively cultural moment captured amid the music and energy of a festive gathering.',
        image: '/images/optimized/festival-cultural-celebrations/3.jpg',
        alt: 'Cultural performance at a Tamil celebration',
      },
      {
        num: '03',
        title: 'Festival Gathering',
        desc: 'Families and guests come together to celebrate traditions and community.',
        image: '/images/optimized/festival-cultural-celebrations/4.jpg',
        alt: 'Community gathering during a cultural festival',
      },
      {
        num: '04',
        title: 'Festive Details & Decorations',
        desc: 'Traditional decorative details and festive colours are preserved in this celebration photograph.',
        image: '/images/optimized/festival-cultural-celebrations/5.jpg',
        alt: 'Traditional festival decorations and details',
      },
      {
        num: '05',
        title: 'Tamil Festival & Cultural Celebration',
        desc: 'Colourful decorations and community moments bring the atmosphere of a Tamil cultural celebration to life.',
        image: '/images/optimized/festival-cultural-celebrations/1.jpg',
        alt: 'Tamil cultural festival celebration',
      },
      {
        num: '06',
        title: 'Traditional Decorations & Festive Lights',
        desc: 'Floral garlands, illuminated temple streets, and vibrant festival ambience captured in rich detail.',
        image: '/images/optimized/festival-cultural-celebrations/2.jpg',
        alt: 'Decorated festival street and traditional celebration in Tamil Nadu',
      },
    ],
  },

  // 9. CORPORATE EVENT PHOTOGRAPHY
  {
    id: 'corporate-events',
    slug: 'corporate-events',
    categoryNumber: '09',
    name: 'Corporate Event Photography',
    heroBadge: '09 — BRAND AUTHORITY & GALAS',
    headline: 'Executive Summits, Galas & Industry Excellence',
    subheadline: 'High-impact commercial photography for international conferences, C-suite keynotes, and gala banquets.',
    heroImage: '/images/optimized/corporate-event-photography/1.jpg',
    introduction:
      'We deliver polished, magazine-grade event photography that establishes brand prestige and authority. Operating with complete professionalism across premier venues in Chennai, Madurai, and Tamil Nadu, we capture keynote speeches, conferences, product launches, award ceremonies, and executive team portraits with clear, thoughtful coverage of the programme and attendees.',
    serviceRoute: '/corporate-events',
    enquiryType: 'corporate',
    ctaText: 'Explore Corporate Photography',
    enquireCtaText: 'Enquire About Corporate Event Coverage',
    momentsIncluded: [
      'Corporate Annual Days & Stage Programmes',
      'Grand Auditorium Awards Banquets & Stage Lighting',
      'Team Camaraderie, Celebrations & Networking',
      'Business Conferences & Executive Seminars',
      'Product Launches & Brand Showcases',
      'VIP Receptions & Step-and-Repeat Photo Stations',
      'Event Highlights for Internal and Social Updates',
      'Full Commercial High-Resolution Usage Licensing',
    ],
    cards: [
      {
        num: '01',
        title: 'Conference & Business Gathering',
        desc: 'Attendees come together for a professional event, with the programme and venue captured in context.',
        image: '/images/optimized/corporate-event-photography/2.jpg',
        alt: 'Corporate conference and business attendees',
      },
      {
        num: '02',
        title: 'Corporate Programme in Action',
        desc: 'A candid frame from a corporate gathering, documenting the people and proceedings.',
        image: '/images/optimized/corporate-event-photography/3.jpg',
        alt: 'Corporate event programme in progress',
      },
      {
        num: '03',
        title: 'Guests & Event Moments',
        desc: 'The event atmosphere and guest interactions are captured as they unfold.',
        image: '/images/optimized/corporate-event-photography/4.jpg',
        alt: 'Guests at a corporate event',
      },
      {
        num: '04',
        title: 'Business Event Highlights',
        desc: 'A documentary view of the people, presentation, and activity at a business gathering.',
        image: '/images/optimized/corporate-event-photography/5.jpg',
        alt: 'Business gathering and event presentation',
      },
      {
        num: '05',
        title: 'Corporate Celebration',
        desc: 'A polished event photograph preserving a key moment from the corporate celebration.',
        image: '/images/optimized/corporate-event-photography/6.jpg',
        alt: 'Corporate event celebration',
      },
      {
        num: '06',
        title: 'Corporate Event & Stage',
        desc: 'A clear view of the event stage and production details prepared for a corporate programme.',
        image: '/images/optimized/corporate-event-photography/1.jpg',
        alt: 'Corporate event stage and production setup',
      },
    ],
  },


  // 11. MATERNITY PHOTOGRAPHY
  {
    id: 'maternity',
    slug: 'maternity',
    categoryNumber: '11',
    name: 'Maternity Photography',
    heroBadge: '11 — THE MIRACLE OF LIFE',
    headline: 'Elegance, Expecting Wonder & Motherhood',
    subheadline: 'Poetic portraits celebrating the feminine form, expectant parents, and the sacred anticipation of new life.',
    heroImage: '/images/optimized/maternity-photography/1.jpg',
    introduction:
      'Carrying new life is one of the most breathtaking chapters in a woman’s journey. Our maternity portrait sessions celebrate expecting mothers with graceful elegance. We combine fine-art studio lighting with sweeping golden-hour outdoor landscapes, welcoming partners and older siblings to join in this celebration of new life.',
    serviceRoute: '/maternity',
    enquiryType: 'maternity',
    ctaText: 'Explore Maternity Photography',
    enquireCtaText: 'Enquire About Maternity Sessions',
    momentsIncluded: [
      'Flowing Luxury Silken Maternity Gowns in Nature',
      'Intimate Expectant Couple Bump Embraces',
      'Dramatic Fine-Art Studio Chiaroscuro Silhouettes',
      'Older Siblings Gently Greeting the Baby Bump',
      'Sunset Coastal Dunelands & Golden Meadow Grasses',
      'Sonogram Ultrasound & Vintage Bootie Flat-Lays',
      'Bespoke Wardrobe & Fabric Styling Consultation',
      'Seamless Maternity-to-Newborn Collective Booking',
    ],
    cards: [
      {
        num: '01',
        title: 'Expecting Couple Together',
        desc: 'A warm portrait of the expecting parents sharing this meaningful time together.',
        image: '/images/optimized/maternity-photography/2.jpg',
        alt: 'Expecting couple portrait',
      },
      {
        num: '02',
        title: 'Motherhood & Family',
        desc: 'A tender maternity photograph focused on the family’s connection and anticipation.',
        image: '/images/optimized/maternity-photography/3.jpg',
        alt: 'Maternity and family portrait',
      },
      {
        num: '03',
        title: 'A Quiet Moment Before Baby',
        desc: 'A calm, intimate portrait preserving a special moment during pregnancy.',
        image: '/images/optimized/maternity-photography/4.jpg',
        alt: 'Expectant parent in a quiet maternity portrait',
      },
      {
        num: '04',
        title: 'Celebrating Motherhood',
        desc: 'A natural portrait celebrating the beauty and emotion of the maternity journey.',
        image: '/images/optimized/maternity-photography/5.jpg',
        alt: 'Maternity portrait celebrating motherhood',
      },
      {
        num: '05',
        title: 'Waiting to Meet You',
        desc: 'A thoughtful portrait marking the family’s anticipation of a new arrival.',
        image: '/images/optimized/maternity-photography/6.jpg',
        alt: 'Expecting parent portrait',
      },
      {
        num: '06',
        title: 'Maternity Portrait',
        desc: 'A graceful portrait celebrating motherhood and the anticipation of welcoming a new baby.',
        image: '/images/optimized/maternity-photography/1.jpg',
        alt: 'Maternity portrait',
      },
    ],
  },

  // 12. GRADUATION PHOTOGRAPHY
  {
    id: 'graduations',
    slug: 'graduations',
    categoryNumber: '12',
    name: 'Graduation Photography',
    heroBadge: '12 — ACADEMIC MILESTONE',
    headline: 'Triumphant Caps, Honors & Campus Legacy',
    subheadline: 'Commemorating university degrees, cap-and-gown regalia, and the immense pride of family and mentors.',
    heroImage: '/images/Graduation-Photography-img-1.jpg',
    introduction:
      'Graduation honors the culmination of years of tireless dedication, scholarship, and achievement. We celebrate graduates in full university regalia, capturing ceremonial caps, hoods, scrolls, family embraces, and campus walks across historic collegiate quads to produce heirloom photographs worthy of your family’s greatest pride.',
    serviceRoute: '/graduations',
    enquiryType: 'graduations',
    ctaText: 'Explore Graduation Photography',
    enquireCtaText: 'Enquire About Graduation Sessions',
    momentsIncluded: [
      'The Graduate Solo in Full Robes, Hood & Scroll',
      'The Iconic Triumphant Mortarboard Cap Toss',
      'Proud Parents, Family Hugs & Tears of Joy',
      'Historic Campus Archways, Quads & Libraries',
      'Study Group Classmates & University Friendships',
      'Commencement Stage Handshakes & Diploma Honors',
      'Evening Commencement Dinner Banquets & Toasts',
      'Luxury Bound Folio Presentation Boxes for Family',
    ],
    cards: [
      {
        num: '01',
        title: 'The Triumphant Cap Toss Celebration',
        desc: 'Graduates in ceremonial robes and purple tassels tossing mortarboards into the air before majestic neoclassical collegiate columns.',
        image: '/images/Graduation-Photography-img-1.jpg',
        alt: 'Graduates in academic gowns tossing mortarboard caps into the air outside neoclassical university building',
      },
      {
        num: '02',
        title: 'Academic Honors & Collegiate Procession',
        desc: 'Scholars, faculty, and graduates gathered on historic collegiate quads in traditional ceremonial gowns to commemorate scholarly achievement.',
        image: '/images/grad_photo.jpg',
        alt: 'University graduates and faculty in ceremonial academic gowns and regalia on campus',
      },
      {
        num: '03',
        title: 'Campus Steps Celebration & Blue Hoods',
        desc: 'Joyful university graduates in academic gowns with light blue hoods cheering and tossing caps on sunny university steps.',
        image: '/images/Graduation-Photography-img-3.jpg',
        alt: 'Group of happy graduates with light blue hoods celebrating on sunny campus steps',
      },
      {
        num: '04',
        title: 'Diploma Honors & Campus Clock Tower',
        desc: 'Proud graduate in cap and gown with a bright red hood holding her tied diploma scroll before the historic collegiate clock tower.',
        image: '/images/Graduation-Photography-img-4.jpg',
        alt: 'Female graduate in cap, gown, and red hood holding diploma scroll before campus clock tower',
      },
      {
        num: '05',
        title: 'The Graduate Solo Portrait in Regalia',
        desc: 'Distinguished individual portrait capturing the pride, accomplishment, and bright future of the graduate in mortarboard and gown.',
        image: '/images/Graduation-Photography-img-5.jpg',
        alt: 'Smiling male graduate solo portrait in mortarboard cap and academic gown',
      },
      {
        num: '06',
        title: 'Classmates & Lifelong University Bonds',
        desc: 'Heartwarming group portrait of close university friends and classmates celebrating together outside historic stone campus chapels.',
        image: '/images/Graduation-Photography-img-6.jpg',
        alt: 'Five university friends and classmates embracing in academic gowns outside historic stone building',
      },
    ],
  },

  // 13. SPORTS PHOTOGRAPHY
  {
    id: 'sports-photography',
    slug: 'sports-photography',
    categoryNumber: '13',
    name: 'Sports Photography',
    heroBadge: '13 — ATHLETIC ACTION & POWER',
    headline: 'High-Speed Action & Unstoppable Athletic Spirit',
    subheadline: 'We freeze the decisive second: raw speed, soaring leaps, and the electric thrill of sporting triumph.',
    heroImage: '/images/sports_shoot_1.jpg',
    heroPosition: 'center 18%',
    introduction:
      'From stadium floodlights and trackside sprints to competitive media days and intense training sessions, our sports photography captures peak performance with split-second precision. Using high-speed optical tracking, crisp strobe lighting, and dramatic low angles, we document explosive energy, authentic grit, and the unforgettable joy of victory.',
    serviceRoute: '/sports-photography',
    enquiryType: 'sports-photography',
    ctaText: 'Explore Sports Photography',
    enquireCtaText: 'Enquire About Sports Photography',
    momentsIncluded: [
      'High-Speed Decisive Action & Peak Motion',
      'Dynamic Athlete Portraits & Dramatic Lighting',
      'Team Rosters & Professional Media Day Sessions',
      'Track, Court, Field & Arena Competitions',
      'Championship Triumphs & Trophy Celebrations',
      'Raw Training Intensity & Conditioning Workouts',
      'Commercial Fitness & Brand Campaign Imagery',
      'High-Burst Shutter Delivery with Crystal Clarity',
    ],
    cards: [
      {
        num: '01',
        title: 'Explosive Athletic Action',
        desc: 'Split-second shutter precision capturing rapid acceleration, mid-air leaps, and the raw kinetic force of competitive sports.',
        image: '/images/sports_shoot_1.jpg',
        alt: 'High-speed action sports photography capturing athletic motion',
        objectPosition: 'center 12%',
      },
      {
        num: '02',
        title: 'Dramatic Strobed Athlete Portraits',
        desc: 'Sculpted rim lighting, dramatic high-contrast shadows, and focused gaze defining the relentless discipline of dedicated athletes.',
        image: '/images/sports_shoot_2.jpg',
        alt: 'Dramatic low-key athletic portrait with rim lighting',
        objectPosition: 'center center',
      },
      {
        num: '03',
        title: 'Team Spirit & Championship Moments',
        desc: 'Joyful locker room camaraderie, sideline anticipation, and the ecstatic roar of victory when the final whistle sounds.',
        image: '/images/sports_shoot_3.jpg',
        alt: 'Sports team celebration and competitive triumph',
        objectPosition: 'center 18%',
      },
      {
        num: '04',
        title: 'Conditioning, Sweat & Grit',
        desc: 'Intimate close-up documentary coverage of grueling training routines, weight rooms, and relentless preparation.',
        image: '/images/sports_shoot_4.jpg',
        alt: 'Close-up sports training and athletic endurance',
        objectPosition: 'center 12%',
      },
      {
        num: '05',
        title: 'Arena & Stadium Atmospheres',
        desc: 'Wide-angle compositions capturing roaring crowds, atmospheric stadium mist, and the grand theatre of Tamil athletics.',
        image: '/images/sports_shoot_5.jpg',
        alt: 'Stadium floodlights and sports arena atmosphere',
        objectPosition: 'center center',
      },
      {
        num: '06',
        title: 'Commercial Fitness & Athletic Apparel',
        desc: 'Polished commercial visuals engineered for sports apparel brands, athletic sponsors, and high-impact digital campaigns.',
        image: '/images/sports_shoot_6.jpg',
        alt: 'Athletic apparel commercial sports shoot',
        objectPosition: 'center center',
      },
    ],
  },

  // 14. PRODUCT PHOTOGRAPHY
  {
    id: 'product-photography',
    slug: 'product-photography',
    categoryNumber: '14',
    name: 'Product Photography',
    heroBadge: '14 — COMMERCIAL CRAFTSMANSHIP',
    headline: 'Meticulous Optics That Elevate Premium Brands',
    subheadline: 'Clean lines, studio-grade reflections, and editorial lifestyle contexts crafted to convert.',
    heroImage: '/images/product_shoot_1.jpg',
    heroPosition: 'center 45%',
    introduction:
      'In a digital marketplace driven by visual impact, exceptional product photography transforms casual browsers into loyal customers. We craft studio e-commerce imagery, macro texture details, and bespoke lifestyle scenes using color-calibrated lighting, precision focus stacking, and pristine reflections. Every angle is engineered to showcase materials, luxury finishes, and brand prestige.',
    serviceRoute: '/product-photography',
    enquiryType: 'product-photography',
    ctaText: 'Explore Product Photography',
    enquireCtaText: 'Enquire About Product Photography',
    momentsIncluded: [
      'Studio Pure-White & High-Key E-Commerce Catalogs',
      'Creative Styled Lifestyle & In-Context Scenes',
      'Ultra-Macro Detailing of Finishes & Textures',
      'Precision Color Calibration & Focus Stacking',
      'Luxury Packaging, Unboxing & Bottle Reflections',
      'Social Media Flat-Lays & Visual Storyboards',
      'High-Resolution Clipping Paths & Transparent PNGs',
      'Full Commercial Reproduction & Advertising Licensing',
    ],
    cards: [
      {
        num: '01',
        title: 'Signature Hero Bottle & Package Display',
        desc: 'Pristine directional lighting accentuating delicate embossed foil, glass contours, and exquisite product architecture.',
        image: '/images/product_shoot_1.jpg',
        alt: 'Commercial product photography hero bottle shot',
        objectPosition: 'center center',
      },
      {
        num: '02',
        title: 'Styled Editorial Lifestyle Contexts',
        desc: 'Organic surfaces, curated botanical accents, and natural sunlit backdrops that immerse the product in aspirational settings.',
        image: '/images/product_shoot_2.jpg',
        alt: 'Styled lifestyle product photography on natural stone texture',
        objectPosition: 'center center',
      },
      {
        num: '03',
        title: 'Macro Textures & Material Craft',
        desc: 'Hyper-focused macro lenses revealing micro-droplets, woven leather, brushed metal grains, and tactile surfaces.',
        image: '/images/product_shoot_3.jpg',
        alt: 'Macro product detail highlighting texture and finish',
        objectPosition: 'center center',
      },
      {
        num: '04',
        title: 'Clean E-Commerce & Transparent Cutouts',
        desc: 'Flawless studio isolation with razor-sharp clipping paths ready for instant deployment on Shopify, Amazon, and print.',
        image: '/images/product_shoot_4.jpg',
        alt: 'Clean white background e-commerce product catalog shoot',
        objectPosition: 'center center',
      },
      {
        num: '05',
        title: 'Artisanal Packaging & Unboxing Elegance',
        desc: 'Preserving the excitement of the customer experience with thoughtfully composed gift boxes, ribbon seals, and tags.',
        image: '/images/product_shoot_5.jpg',
        alt: 'Luxury packaging and unboxing product photography',
        objectPosition: 'center center',
      },
      {
        num: '06',
        title: 'Dynamic Multi-Product Collections',
        desc: 'Harmonious geometric arrangements displaying complete skincare lines, seasonal flavors, and luxury ensembles.',
        image: '/images/product_shoot_6.jpg',
        alt: 'Multi-item collection product group arrangement',
        objectPosition: 'center center',
      },
    ],
  },

  // 15. CAR & VEHICLE PHOTOGRAPHY
  {
    id: 'car-photography',
    slug: 'car-photography',
    categoryNumber: '15',
    name: 'Car & Vehicle Photography',
    heroBadge: '15 — AUTOMOTIVE SCULPTURE & SPEED',
    headline: 'Sculpted Reflections & Pure Automotive Passion',
    subheadline: 'From timeless Tamil classics to modern exotic supercars, we celebrate the art of automotive design.',
    heroImage: '/images/car_shoot_1.jpg',
    heroPosition: 'center center',
    introduction:
      'Automotive photography demands mastery over curvature, metallic reflections, and dynamic velocity. We shoot bespoke location editorials on winding countryside passes, private airstrips, and urban architectural backdrops. Using polarized optics, light painting, and rolling shutter rigs, we accentuate every aerodynamic contour, polished alloy, and handcrafted cockpit stitch.',
    serviceRoute: '/car-photography',
    enquiryType: 'car-photography',
    ctaText: 'Explore Car Photography',
    enquireCtaText: 'Enquire About Car Photography',
    momentsIncluded: [
      'Golden-Hour Rig Shots & Rolling Motion Tracking',
      'Hyper-Detailed Interior Cockpit & Leather Stitches',
      'Sculpted Metallic Curves & Light-Painted Night Shoots',
      'Airfield, Circuit & Countryside Scenic Routes',
      'Supercar Showroom & Private Collector Portfolios',
      'Classic Vintage Tamil Restorations & Concours Displays',
      'Commercial Dealership & Editorial Press Releases',
      'Ultra-High-Resolution Large-Format Wall Art Prints',
    ],
    cards: [
      {
        num: '01',
        title: 'Golden-Hour Rolling Track Motion',
        desc: 'Fluid shutter blur capturing dynamic wheels at speed while the bodywork remains razor-sharp against the fading sunset.',
        image: '/images/car_shoot_1.jpg',
        alt: 'Rolling motion tracking car photography on open road',
        objectPosition: 'center center',
      },
      {
        num: '02',
        title: 'Aerodynamic Stance & Front 3/4 Profiling',
        desc: 'Low-angle compositions that emphasize aggressive splitters, wide wheelbases, and the commanding presence of modern engineering.',
        image: '/images/car_shoot_2.jpg',
        alt: 'Supercar front three quarter editorial stance portrait',
        objectPosition: 'center center',
      },
      {
        num: '03',
        title: 'Handcrafted Interior & Cockpit Details',
        desc: 'Soft ambient illumination highlighting diamond-quilted leather, milled aluminum toggles, and illuminated digital dashboards.',
        image: '/images/car_shoot_3.jpg',
        alt: 'Detailed automotive cockpit interior steering wheel and gauges',
        objectPosition: 'center center',
      },
      {
        num: '04',
        title: 'Sculpted Tail Lamps & Exhaust Profiles',
        desc: 'Atmospheric twilight compositions focusing on carbon-fiber rear diffusers, glowing quad exhaust tips, and brake calipers.',
        image: '/images/car_shoot_4.jpg',
        alt: 'Automotive rear profile and tail light signature',
        objectPosition: 'center center',
      },
      {
        num: '05',
        title: 'Fashion Portrait & Styling',
        desc: 'A composed fashion portrait highlighting the look, styling, and subject’s expression.',
        image: '/images/optimized/model-fashion-photography/1.jpg',
        alt: 'Fashion portrait with professional styling',
        objectPosition: 'center center',
      },
      {
        num: '06',
        title: 'Model Portfolio Portrait',
        desc: 'A clean portfolio image focused on the model’s expression and presentation.',
        image: '/images/optimized/model-fashion-photography/2.jpg',
        alt: 'Model portfolio portrait',
        objectPosition: 'center center',
      },
    ],
  },


  // 17. MODEL & FASHION SHOOT
  {
    id: 'model-photography',
    slug: 'model-photography',
    categoryNumber: '08',
    name: 'Model & Fashion Shoot',
    heroBadge: '08 — MODEL & FASHION SHOOT',
    headline: 'Model & Fashion Shoot',
    subheadline: 'Professional fashion photography, creative model portfolios, and editorial-style portraits that highlight individual style, personality, and visual storytelling.',
    heroImage: '/images/optimized/model-fashion-photography/3.jpg',
    heroPosition: 'center 20%',
    quoteImagePosition: 'center 20%',
    introduction:
      'From creative fashion concepts to professional model portfolios, Keyaan Events delivers thoughtfully composed portraits, stylish photography, and visually compelling images for aspiring models, fashion brands, and personal portfolios.',
    serviceRoute: '/model-photography',
    enquiryType: 'model-photography',
    ctaText: 'Explore Model & Fashion Shoot',
    enquireCtaText: 'Enquire About Model Photography',
    momentsIncluded: [
      'Creative Model Portfolios & Comp Cards',
      'Traditional & Contemporary Fashion Editorial Concepts',
      'Natural Light & Studio Portrait Sessions',
      'Outdoor & Heritage Architecture Backdrops',
      'Creative Styling & Posing Direction',
      'Studio Strobes, Softboxes & Parabolic Modifiers',
      'Natural Skin-Tone Retouching & Color Grading',
      'Wardrobe Changes & Personalized Session Planning',
    ],
    cards: [
      {
        num: '01',
        title: 'High-Fashion Studio Editorial',
        desc: 'Clean geometric lines, striking silhouette posing, and sculptured studio strobes designed for fashion magazines.',
        image: '/images/optimized/model-fashion-photography/2.jpg',
        alt: 'High fashion editorial studio model portrait',
        objectPosition: 'center 12%',
      },
      {
        num: '02',
        title: 'Creative Fashion Editorial',
        desc: 'An expressive fashion frame shaped by styling, pose, and thoughtful composition.',
        image: '/images/optimized/model-fashion-photography/3.jpg',
        alt: 'Creative fashion editorial portrait',
        objectPosition: 'center 10%',
      },
      {
        num: '03',
        title: 'Contemporary Model Portrait',
        desc: 'A polished portrait for a model portfolio or personal fashion collection.',
        image: '/images/optimized/model-fashion-photography/4.jpg',
        alt: 'Contemporary model portrait',
        objectPosition: 'center 20%',
      },
      {
        num: '04',
        title: 'Fashion & Personal Style',
        desc: 'A portrait showcasing personal style through considered wardrobe and presentation.',
        image: '/images/optimized/model-fashion-photography/5.jpg',
        alt: 'Fashion photography portrait',
        objectPosition: 'center 10%',
      },
      {
        num: '05',
        title: 'Editorial Portrait',
        desc: 'A refined editorial-style portrait with an emphasis on the subject and visual mood.',
        image: '/images/optimized/model-fashion-photography/6.jpg',
        alt: 'Editorial model portrait',
        objectPosition: 'center 10%',
      },
      {
        num: '06',
        title: 'Commercial Campaign & Lookbook Styling',
        desc: 'Versatile, approachable aesthetics engineered for clothing designers, accessories brands, and digital lookbooks.',
        image: '/images/optimized/model-fashion-photography/1.jpg',
        alt: 'Commercial fashion lookbook clothing brand photography',
        objectPosition: 'center 12%',
      },
    ],
  },
]

export const getCategoryBySlug = (slug) => {
  if (!slug) return null
  const s = String(slug).toLowerCase().trim()
  return (
    photographyCategories.find((cat) => {
      const cSlug = String(cat.slug || '').toLowerCase().trim()
      const cId = String(cat.id || '').toLowerCase().trim()
      if (cSlug === s || cId === s) return true
      if (s === 'birthdays' && (cSlug === 'birthday-photography' || cId === 'birthdays')) return true
      if (s === 'birthday-photography' && (cId === 'birthdays' || cSlug === 'birthdays')) return true
      if (s === 'pre-wedding' && (cId === 'engagement' || cSlug === 'engagement')) return true
      if (s === 'portraits' && (cId === 'corporate-events' || cSlug === 'corporate-events')) return true
      if (s === 'sports' || s === 'sports-shoot' || s === 'sports-photography') {
        if (cId === 'sports-photography' || cSlug === 'sports-photography' || cId === 'sports-shoot') return true
      }
      if (s === 'product' || s === 'product-shoot' || s === 'product-photography') {
        if (cId === 'product-photography' || cSlug === 'product-photography' || cId === 'product-shoot') return true
      }
      if (s === 'car' || s === 'cars' || s === 'car-shoot' || s === 'cars-shoot' || s === 'car-photography') {
        if (cId === 'car-photography' || cSlug === 'car-photography' || cId === 'car-shoot') return true
      }
      if (s === 'reel' || s === 'reels' || s === 'reels-shoot' || s === 'reels-shoots' || s === 'reel-shoot') {
        if (cId === 'reels-shoots' || cSlug === 'reels-shoots' || cId === 'reels-shoot') return true
      }
      if (s === 'model' || s === 'model-shoot' || s === 'model-photography') {
        if (cId === 'model-photography' || cSlug === 'model-photography' || cId === 'model-shoot') return true
      }
      return false
    }) || null
  )
}

