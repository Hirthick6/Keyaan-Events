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
    heroBadge: '01 — THE SACRED COVENANT',
    headline: 'From Sacred Vows to Timeless Portraits',
    subheadline: 'We chronicle every chapter of your celebration with reverence, artistry, and authentic presence.',
    heroImage: '/images/photographys/wedding-photography/1.jpg',
    introduction:
      'Every wedding is an unrepeatable tapestry of sacred traditions and quiet emotions. From historic British church ceremonies and cathedral aisles to countryside manor receptions and romantic estate gardens, our documentary approach captures tears of joy, laughter, delicate lace, and the timeless exchange of rings with fine-art mastery.',
    serviceRoute: '/weddings',
    enquiryType: 'wedding',
    ctaText: 'Explore Wedding Photography',
    enquireCtaText: 'Enquire About Wedding Photography',
    momentsIncluded: [
      'Traditional Church Ceremonies & Altar Vows',
      'Walking Down the Aisle & Confetti Recessional',
      'Exchanging Rings & Sacred Promises',
      'Romantic Golden-Hour Newlywed Portraits',
      'Bride & Groom Fine-Art Editorial Portraits',
      'Historic Church & Countryside Manor Venues',
      'Evening Receptions & First Dance',
      'Multigenerational Family Heirloom Portraits',
    ],
    cards: [
      {
        num: '01',
        title: 'Traditional Church Vows & Altar',
        desc: 'The sacred stillness of the church aisle, timeless choral hymns, and the reverent exchange of holy vows at the altar.',
        image: '/images/photographys/wedding-photography/2.jpg',
        alt: 'Traditional British church wedding ceremony with floral arch at altar',
      },
      {
        num: '02',
        title: 'Walking Down the Aisle',
        desc: 'Celebrate the unforgettable moment of walking down the aisle, surrounded by loved ones, beautiful details, and genuine emotion.',
        image: '/images/photographys/wedding-photography/3.jpg',
        alt: 'Bride and groom kissing passionately in front of wedding pavilion',
      },
      {
        num: '03',
        title: 'Exchange of Rings & Sacred Promises',
        desc: 'Tender macro details of precious wedding bands, clasped hands, and intimate heartfelt commitments spoken from the soul.',
        image: '/images/photographys/wedding-photography/4.jpg',
        alt: 'Close-up macro detail of wedding bands and hands held together',
      },
      {
        num: '04',
        title: 'Historic Church & Countryside Venues',
        desc: 'Romantic architectural backdrops — from ancient stone parish arches to grand countryside manors glowing in afternoon light.',
        image: '/images/photographys/wedding-photography/5.jpg',
        alt: 'Bride and groom in grand timber-frame wedding barn aisle with floral installations',
      },
      {
        num: '05',
        title: 'Romantic Couple Portraits',
        desc: 'Stealing thirty golden-hour minutes alone as newlyweds in the estate gardens away from the festive crowd.',
        image: '/images/photographys/wedding-photography/6.jpg',
        alt: 'Newlywed couple standing together by historic stone church doorway with floral arches',
      },
      {
        num: '06',
        title: 'Candid Family & Generational Legacy',
        desc: 'Proud parents embracing, grandparents wiping happy tears, and joyful confetti celebrations preserved forever.',
        image: '/images/photographys/wedding-photography/7.jpg',
        alt: 'Bride and groom joyfully showered in colorful confetti outside historic venue',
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
    heroImage: '/images/photographys/birthday-celebrations/1.jpg',
    introduction:
      'We believe birthdays are filled with precious little stories beyond the cake cutting: the wide-eyed wonder of a child discovering their balloon arch, the secret laughter between best friends, and the heartfelt toasts of multi-generational family jubilees. We provide vibrant, unobtrusive event storytelling across the UK.',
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
        title: 'Artisanal Birthday Cake & Sweet Table',
        desc: 'Macro details of delicate sugar artistry, shimmering candles, handcrafted pastries, and whimsical floral dessert arrangements.',
        image: '/images/photographys/birthday-celebrations/2.jpg',
        alt: 'Elegant tiered artisanal birthday cake with warm ambient lighting',
      },
      {
        num: '02',
        title: 'The Wish & Candle-Blowing Moment',
        desc: 'The room hushes as the golden sparklers glow, capturing wide-eyed wonder, joyful wishes, and celebratory cheer.',
        image: '/images/photographys/birthday-celebrations/3.jpg',
        alt: 'Children celebrating around birthday cake with sparkler candles and balloons',
      },
      {
        num: '03',
        title: 'Bespoke Celebrations & Candle Glow',
        desc: 'The room hushes as glowing sparkler candles illuminate radiant smiles, shared laughter, and unforgettable party cheer.',
        image: '/images/photographys/birthday-celebrations/4.jpg',
        alt: 'Birthday girl making a wish and blowing out glowing sparkler candles with friends',
      },
      {
        num: '04',
        title: 'First Birthday Cake Smash Wonder',
        desc: 'Untamed childhood curiosity, tiny strawberry frosting-coated fingers, and priceless giggles during the landmark first birthday.',
        image: '/images/photographys/birthday-celebrations/5.jpg',
        alt: 'Baby girl in strawberry dress celebrating first birthday cake smash',
      },
      {
        num: '05',
        title: 'Milestone Studio & Theme Portraits',
        desc: 'Curated milestone birthday sets with custom teepee tents, balloon styling, plush textures, and charming bespoke outfits.',
        image: '/images/photographys/birthday-celebrations/6.jpg',
        alt: 'Baby boy smiling on plush rug with birthday cake, balloons, and teepee decor',
      },
      {
        num: '06',
        title: 'Family Warmth & Shared Laughter',
        desc: 'Heartwarming family moments with parents and siblings in party hats, singing together around the birthday table.',
        image: '/images/photographys/birthday-celebrations/1.jpg',
        alt: 'Happy family gathered around the birthday cake wearing party hats',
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
    heroImage: '/images/photographys/engagement-photography/1.jpg',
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
        title: 'The Surprise Proposal Moment',
        desc: 'The breathtaking instant on bended knee, the stunned disbelief, joyful tears, and the heartfelt answer whispered in return.',
        image: '/images/photographys/engagement-photography/2.jpg',
        alt: 'Romantic surprise proposal on bended knee with candlelit rooftop terrace setting',
      },
      {
        num: '02',
        title: 'Historic Architecture & Couple Portraits',
        desc: 'Timeless, romantic couple portraits framed by Chennai’s majestic Victorian heritage facades and lush tree canopies.',
        image: '/images/photographys/engagement-photography/3.jpg',
        alt: 'Engaged couple embracing in front of Victorian Romanesque stone architecture and lush trees',
      },
      {
        num: '03',
        title: 'Tower Bridge Chennai Romance',
        desc: 'Iconic Chennai riverside portraits bathed in soft daylight, framed by the majestic twin towers of historic Tower Bridge.',
        image: '/images/photographys/engagement-photography/4.jpg',
        alt: 'Engaged couple in chic black attire holding hands tenderly by Tower Bridge',
      },
      {
        num: '04',
        title: 'Westminster & Big Ben Landmarks',
        desc: 'Timeless architectural engagement photography along the Thames with Big Ben and Parliament rising gracefully behind.',
        image: '/images/photographys/engagement-photography/5.jpg',
        alt: 'Engaged couple smiling warmly together beside Westminster Bridge and Big Ben',
      },
      {
        num: '05',
        title: 'St Paul’s & Millennium Bridge Walk',
        desc: 'Strolling hand in hand across Chennai’s Millennium Bridge with the grand dome of St Paul’s Cathedral in view.',
        image: '/images/photographys/engagement-photography/6.jpg',
        alt: 'Engaged couple holding hands in evening wear on Millennium Bridge with St Paul’s Cathedral',
      },
      {
        num: '06',
        title: 'Palace of Westminster Golden Hour',
        desc: 'Romantic, joyful couple embraces framed by the gothic towers of Parliament under glowing Chennai skies.',
        image: '/images/photographys/engagement-photography/1.jpg',
        alt: 'Happy engaged couple hugging with the Palace of Westminster in the backdrop',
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
    heroImage: '/images/photographys/baby-newborn-photography/1.jpg',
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
        title: 'Peaceful Newborn Slumber',
        desc: 'Tranquil portraits of sleeping newborns nestled in organic textured wraps, bathed in soft diffused natural window light.',
        image: '/images/photographys/baby-newborn-photography/2.jpg',
        alt: 'Peaceful sleeping newborn baby wrapped gently in soft linen',
      },
      {
        num: '02',
        title: 'Tiny Macro Details',
        desc: 'Micro-perspective photographs of tiny eyelashes, wrinkled toes, miniature fingernails, and soft downy newborn curls.',
        image: '/images/photographys/baby-newborn-photography/3.jpg',
        alt: 'Macro detail of newborn tiny feet held gently by parent hands',
      },
      {
        num: '03',
        title: 'Spring Garden Joy & Laughter',
        desc: 'Playful outdoor moments as parents lift their giggling baby high among blooming spring cherry blossoms.',
        image: '/images/photographys/baby-newborn-photography/4.jpg',
        alt: 'Parents joyfully holding baby up in blooming spring garden',
      },
      {
        num: '04',
        title: 'Cozy In-Home Family Milestones',
        desc: 'Heartwarming in-home portraits of loving parents cradling and supporting their curious, bright-eyed baby on the living room sofa.',
        image: '/images/photographys/baby-newborn-photography/5.jpg',
        alt: 'Smiling parents sitting on sofa supporting their happy red-haired baby in living room',
      },
      {
        num: '05',
        title: 'Curious Toddler Woodland Walks',
        desc: 'Unscripted lifestyle adventures exploring the forest together, following little pointing fingers and contagious toddler giggles.',
        image: '/images/photographys/baby-newborn-photography/6.jpg',
        alt: 'Parents and laughing toddler exploring woodland trail together',
      },
      {
        num: '06',
        title: 'Golden Hour Meadow Connection',
        desc: 'Warm, luminous sunset portraits of the whole family relaxing together on open green meadow grass.',
        image: '/images/photographys/baby-newborn-photography/1.jpg',
        alt: 'Family with two young children sitting happily in grassy field during golden hour sunset',
      },
    ],
  },

  // 6. FESTIVAL & CULTURAL CELEBRATIONS (UK-Focused)
  {
    id: 'festivals',
    slug: 'festivals',
    categoryNumber: '06',
    name: 'Festival & Cultural Celebrations',
    heroBadge: '06 — BRITISH HERITAGE & SEASONS',
    headline: 'Christmas Magic, Autumn Glow & UK Festivities',
    subheadline: 'Vivid seasonal storytelling — from illuminated British Christmas markets to cozy hearths and autumn harvest fairs.',
    heroImage: '/images/photographys/festival-cultural-celebrations/1.jpg',
    introduction:
      'We celebrate authentic British cultural traditions and seasonal events with deep reverence for ambience and light. From festive Christmas markets illuminated by golden fairy lights, grand fir trees, and fireside hearths to crisp autumn pumpkin patches, carved Jack-o’-Lanterns, Easter springtime garden fairs, and summer community gatherings.',
    serviceRoute: '/festivals',
    enquiryType: 'festivals',
    ctaText: 'Explore Festival Celebrations',
    enquireCtaText: 'Enquire About Seasonal Photography',
    momentsIncluded: [
      'British Christmas Market Stalls & Fair Lights',
      'The Grand Decorated Christmas Tree & Baubles',
      'Cozy Fireside Hearths & Holiday Tablescapes',
      'Autumn Harvest Pumpkin Patch Family Excursions',
      'Hand-Carved Jack-o’-Lanterns at Dusk',
      'Bonfire Night & Sparkler Light Paintings',
      'Springtime Easter Celebrations & Garden Egg Hunts',
      'British Community Heritage & Summer Fetes',
    ],
    cards: [
      {
        num: '01',
        title: 'Christmas Market Stalls & Fair Lights',
        desc: 'Steam rising from artisanal stalls, wooden chalets, mulled cider cups, and thousands of twinkling amber fairy lights overhead.',
        image: '/images/photographys/festival-cultural-celebrations/2.jpg',
        alt: 'Traditional British Christmas market illuminated by warm golden lights',
      },
      {
        num: '02',
        title: 'The Great Christmas Tree & Baubles',
        desc: 'Heirloom crystal ornaments, sparkling stars, and the reverent wonder of children looking upward at the grand decorated fir.',
        image: '/images/photographys/festival-cultural-celebrations/3.jpg',
        alt: 'Warm glowing Christmas tree decorated with golden baubles',
      },
      {
        num: '03',
        title: 'Cozy Fireside Hearth & Stockings',
        desc: 'Crackling open fireplace, knit stockings hung with care, fresh pine sprigs, and family gatherings on Christmas Eve.',
        image: '/images/photographys/festival-cultural-celebrations/4.jpg',
        alt: 'Cozy fireplace mantel decorated with evergreen pine garlands and candles',
      },
      {
        num: '04',
        title: 'Summer Music Festivals & Live Stages',
        desc: 'Vibrant outdoor festival storytelling capturing cheering crowds, sunlit stages, and the energetic atmosphere of British summer music gatherings.',
        image: '/images/photographys/festival-cultural-celebrations/5.jpg',
        alt: 'Joyful crowd cheering with hands up at an outdoor summer music festival stage',
      },
      {
        num: '05',
        title: 'Winter Wonderland & Holiday Sled Portraits',
        desc: 'Magical festive portraits with little sisters in holiday red dresses sitting together on a rustic wooden sled amidst snowy pines and lanterns.',
        image: '/images/photographys/festival-cultural-celebrations/1.jpg',
        alt: 'Two young sisters in red holiday dresses laughing on a wooden sled with snowy Christmas trees and lanterns',
      },
      {
        num: '06',
        title: 'Halloween Costumes & Carved Pumpkin Evenings',
        desc: 'Playful Halloween memories capturing children in witch hats and costumes on the front porch with hand-carved Jack-o’-Lanterns.',
        image: '/images/photographys/festival-cultural-celebrations/2.jpg',
        alt: 'Two young girls in Halloween witch costumes sitting on doorstep with carved pumpkins',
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
    heroImage: '/images/photographys/corporate-event-photography/1.jpg',
    introduction:
      'We deliver polished, magazine-grade event photography that establishes brand prestige and authority. Operating with complete professionalism across premier UK venues, we capture C-suite keynotes, interactive panel discussions, black-tie awards banquets, product launches, and executive team portraits with rapid turnaround for PR teams.',
    serviceRoute: '/corporate-events',
    enquiryType: 'corporate',
    ctaText: 'Explore Corporate Photography',
    enquireCtaText: 'Enquire About Corporate Event Coverage',
    momentsIncluded: [
      'Tower Bridge Riverside VIP Receptions & Galas',
      'Grand Auditorium Awards Banquets & Stage Lighting',
      'Team Camaraderie, Celebrations & After-Parties',
      'Ceremonial Black-Tie Formal Banquets & Dining',
      'Executive Summits & Stately Boardroom Documentary',
      'Red Carpet & Studio Step-and-Repeat Photo Stations',
      'Same-Day Press Select Delivery for Social PR',
      'Full Commercial High-Resolution Usage Licensing',
    ],
    cards: [
      {
        num: '01',
        title: 'Tower Bridge VIP Reception',
        desc: 'Glamorous networking reception on the Chennai riverside with Tower Bridge backdrop, capturing attendees in black-tie attire enjoying drinks.',
        image: '/images/photographys/corporate-event-photography/2.png',
        alt: 'Attendees in evening wear holding drinks at corporate awards reception by Tower Bridge',
      },
      {
        num: '02',
        title: 'Grand Awards Gala & Auditorium Banquet',
        desc: 'Dramatic perspectives of grand corporate awards banquets, featuring illuminated branding stages, chandeliers, and seated banquet dining.',
        image: '/images/photographys/corporate-event-photography/3.jpg',
        alt: 'Grand corporate gala dinner and awards banquet in luxury auditorium ballroom',
      },
      {
        num: '03',
        title: 'Team Camaraderie & After-Hours Socials',
        desc: 'Lively, high-energy team celebrations and conference socials capturing enthusiastic coworkers bonding and celebrating milestone achievements.',
        image: '/images/photographys/corporate-event-photography/4.jpg',
        alt: 'Enthusiastic corporate team celebrating with drinks and conference badges',
      },
      {
        num: '04',
        title: 'Ceremonial Black-Tie Banquet',
        desc: 'High-angle banquet coverage capturing formal ceremonial dinners, round dining tables, waited service, and distinguished guests in formal attire.',
        image: '/images/photographys/corporate-event-photography/5.png',
        alt: 'Overhead perspective of corporate formal gala banquet dinner with circular tables',
      },
      {
        num: '05',
        title: 'Executive Summit & Boardroom Discussions',
        desc: 'Timeless monochrome editorial documentary capturing senior executives and industry leaders in meaningful boardroom discussions.',
        image: '/images/photographys/corporate-event-photography/6.png',
        alt: 'Black and white photograph of business executives conversing in stately boardroom',
      },
      {
        num: '06',
        title: 'Studio Step-and-Repeat Photo Station',
        desc: 'Polished studio step-and-repeat portrait stations with professional softbox lighting, providing magazine-quality group portraits for gala guests.',
        image: '/images/photographys/corporate-event-photography/1.jpg',
        alt: 'Photographer shooting corporate group portrait at gala photo studio booth with softboxes',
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
    heroImage: '/images/photographys/maternity-photography/1.jpg',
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
        title: 'Flowing Gowns in Golden Meadows',
        desc: 'Silken maternity gowns sweeping across sunlit tall grasses, capturing the majestic grace of expecting motherhood.',
        image: '/images/photographys/maternity-photography/2.jpg',
        alt: 'Expectant mother in flowing gown holding her baby bump at sunset',
      },
      {
        num: '02',
        title: 'Golden Hour Meadow Bump Embrace',
        desc: 'Expecting parents standing together in golden meadow light, husband holding his smiling pregnant wife in a soft white knit sweater.',
        image: '/images/photographys/maternity-photography/3.jpg',
        alt: 'Expecting couple standing in sunset meadow with husband embracing pregnant wife',
      },
      {
        num: '03',
        title: 'Wildflower Meadow & Magenta Lace',
        desc: 'Radiant expectant mother in a flowing off-the-shoulder magenta lace gown embraced tenderly by her husband among yellow wildflowers.',
        image: '/images/photographys/maternity-photography/4.jpg',
        alt: 'Pregnant woman in magenta lace gown holding baby bump with husband in wildflower field',
      },
      {
        num: '04',
        title: 'Spring Blossom Park Bench Reverie',
        desc: 'Relaxed romantic moments under blooming spring blossom trees as the expecting mother rests comfortably on a park bench with her husband.',
        image: '/images/photographys/maternity-photography/5.jpg',
        alt: 'Expecting couple relaxing on wooden park bench under blooming spring trees',
      },
      {
        num: '05',
        title: 'Botanical Garden Tender Bump Touch',
        desc: 'Intimate moments in lush botanical gardens with parents gently resting their hands together on the baby bump in gentle natural light.',
        image: '/images/photographys/maternity-photography/6.jpg',
        alt: 'Couple gently resting hands on pregnant belly in lush botanical garden',
      },
      {
        num: '06',
        title: 'Couture Tulle Gown Fine-Art Portrait',
        desc: 'Breathtaking editorial maternity fine-art portrait featuring an expectant mother in a voluminous ruffled tulle couture gown in a wild grassy meadow.',
        image: '/images/photographys/maternity-photography/1.jpg',
        alt: 'Expectant mother in ruffled tulle couture gown standing in wild grass meadow',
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
        desc: 'Wide-angle compositions capturing roaring crowds, atmospheric stadium mist, and the grand theatre of British athletics.',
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
    subheadline: 'From timeless British classics to modern exotic supercars, we celebrate the art of automotive design.',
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
      'Classic Vintage British Restorations & Concours Displays',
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
        title: 'Classic Heritage & Vintage Restorations',
        desc: 'Timeless British country estates and historic cobblestones complementing vintage chrome bumpers and wire wheels.',
        image: '/images/photographys/model-fashion-photography/1.jpg',
        alt: 'Classic vintage motorcar on country estate grounds',
        objectPosition: 'center center',
      },
      {
        num: '06',
        title: 'Dramatic Night Light Painting & Reflections',
        desc: 'Handheld continuous LED sweeps carving glowing metallic highlights across dark body panels in atmospheric hangar settings.',
        image: '/images/photographys/model-fashion-photography/2.jpg',
        alt: 'Light painted automotive night photography',
        objectPosition: 'center center',
      },
    ],
  },


  // 17. MODEL & FASHION PHOTOGRAPHY
  {
    id: 'model-photography',
    slug: 'model-photography',
    categoryNumber: '17',
    name: 'Model & Fashion Photography',
    heroBadge: '17 — HAUTE COUTURE & EDITORIAL EXPRESSION',
    headline: 'High-Fashion Aesthetics & Striking Model Portfolios',
    subheadline: 'Poetic lighting, avant-garde posing, and editorial direction that build commanding agency books.',
    heroImage: '/images/photographys/model-fashion-photography/1.jpg',
    heroPosition: 'center 18%',
    quoteImagePosition: 'center 18%',
    introduction:
      'Whether you are an aspiring talent building your inaugural agency Z-card or an established model updating your international portfolio, we offer high-fashion creative direction, sculptural studio lighting, and location editorial setups. We collaborate closely with stylists, makeup artists, and creatives to produce compelling images that exude personality, versatility, and timeless allure.',
    serviceRoute: '/model-photography',
    enquiryType: 'model-photography',
    ctaText: 'Explore Model Photography',
    enquireCtaText: 'Enquire About Model Photography',
    momentsIncluded: [
      'Comprehensive Agency Z-Card & Comp Sheet Portfolios',
      'Haute Couture High-Fashion Editorial Concepts',
      'Clean Commercial Headshots & Natural Beauty Test Shoots',
      'Location Street-Style & Architecture Backdrops',
      'Creative Mood-Board Development & Posing Direction',
      'Studio Strobes, Softboxes & Parabolic Modifiers',
      'High-End Frequency Separation & Texture-Preserving Retouching',
      'Wardrobe Changes & Full Creative Freedom',
    ],
    cards: [
      {
        num: '01',
        title: 'High-Fashion Studio Editorial',
        desc: 'Clean geometric lines, striking silhouette posing, and sculptured studio strobes designed for fashion magazines.',
        image: '/images/photographys/model-fashion-photography/2.jpg',
        alt: 'High fashion editorial studio model portrait',
        objectPosition: 'center 12%',
      },
      {
        num: '02',
        title: 'Natural Beauty & Expressive Headshots',
        desc: 'Minimalist makeup, honest eye contact, and delicate natural lighting showcasing authentic bone structure and skin fidelity.',
        image: '/images/photographys/model-fashion-photography/3.jpg',
        alt: 'Close-up natural beauty model test headshot',
        objectPosition: 'center 10%',
      },
      {
        num: '03',
        title: 'Avant-Garde Styling & Dramatic Shadows',
        desc: 'Bold sartorial statements, dynamic fabrics in motion, and chiaroscuro lighting that pushes creative boundaries.',
        image: '/images/photographys/model-fashion-photography/4.jpg',
        alt: 'Dramatic avant-garde fashion shoot with creative shadows',
        objectPosition: 'center 20%',
      },
      {
        num: '04',
        title: 'Urban Street Style & Architectural Mood',
        desc: 'Chennai’s iconic concrete brutalism and historical façades providing rich, contemporary context for street-fashion lookbooks.',
        image: '/images/photographys/model-fashion-photography/5.jpg',
        alt: 'Urban street style model photoshoot in Chennai setting',
        objectPosition: 'center 10%',
      },
      {
        num: '05',
        title: 'Movement, Fabric & Fluidity',
        desc: 'High-speed flashes capturing flowing silk gowns, airborne hair, and unscripted motion that radiates confidence.',
        image: '/images/photographys/model-fashion-photography/6.jpg',
        alt: 'Dynamic fashion model in motion with flowing fabric',
        objectPosition: 'center 10%',
      },
      {
        num: '06',
        title: 'Commercial Campaign & Lookbook Styling',
        desc: 'Versatile, approachable aesthetics engineered for clothing designers, accessories brands, and digital lookbooks.',
        image: '/images/photographys/model-fashion-photography/1.jpg',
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

