import { Link } from 'react-router-dom'
import { Building2, Phone } from 'lucide-react'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { siteConfig } from '../data/siteConfig'
import AlternatingShowcase from '../components/sections/AlternatingShowcase'

const corporateServices = [
  {
    id: 'corporate-stage-production',
    title: 'Corporate Stage & Backdrop Production',
    subtitle: 'Conference, Annual Day & Launch Design',
    description: 'Professional stage architecture, branded backdrops, presentation zones, and venue-ready production design for conferences, annual celebrations, launches, seminars, and award ceremonies.',
    image: '/images/photographys/corporate-event-production/1.jpg',
    features: ['Branded stage and backdrop production', 'Venue-specific layouts', 'Complete setup and execution'],
  },
  {
    id: 'corporate-led-displays',
    title: 'LED Wall & Presentation Displays',
    subtitle: 'Clear Visual Communication',
    description: 'High-quality LED walls and presentation displays keep keynote content, brand films, speaker visuals, and live event moments clear for every attendee.',
    image: '/images/photographys/corporate-event-production/2.jpg',
    features: ['LED wall and presentation playback', 'Speaker and content coordination', 'Technical backup planning'],
  },
  {
    id: 'corporate-audio-lighting',
    title: 'Professional Audio & Lighting',
    subtitle: 'Sound, Light & Stage Control',
    description: 'Our technical crew coordinates microphones, room sound, stage lighting, show cues, and operator support so every speech, panel, award, and performance runs smoothly.',
    image: '/images/photographys/corporate-event-production/3.jpg',
    features: ['Professional audio systems', 'Stage and ambient lighting', 'On-site technical operators'],
  },
  {
    id: 'corporate-live-coverage',
    title: 'Multi-Camera Coverage & Live Coordination',
    subtitle: 'End-to-End Event Execution',
    description: 'From multi-camera coverage to live switching and event-day coordination, we connect the creative, technical, and operational details into one dependable production plan.',
    image: '/images/photographys/corporate-event-production/4.jpg',
    features: ['Multi-camera event coverage', 'Live production coordination', 'Complete event setup and execution'],
  },
]

export default function CorporateProduction() {
  return (
    <div className="bg-ivory text-charcoal">
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 bg-deep-charcoal text-ivory overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('/images/photographys/corporate-event-production/1.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-charcoal/85 via-deep-charcoal/75 to-deep-charcoal" />
        <div className="relative container-luxury px-6 lg:px-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold/40 bg-gold/10 text-gold text-xs uppercase tracking-[0.25em] mb-6">
            <Building2 className="w-3.5 h-3.5" />
            Corporate Events · Chennai · Madurai
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-wide text-ivory mb-6">
            Corporate Event Production
          </h1>
          <p className="text-body-lg text-ivory/75 max-w-3xl mx-auto leading-relaxed mb-8">
            Professional production and technical support for corporate conferences, annual celebrations, business summits, product launches, seminars, award ceremonies, and company events.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/check-availability" className="px-7 py-3.5 bg-gold text-deep-charcoal font-nav text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5BA78] transition-colors">
              Plan Your Production
            </Link>
            <a
              href={getWhatsAppUrl(siteConfig.whatsapp, 'Hello Keyaan Events! I would like to enquire about Corporate Event Production.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 border border-ivory/30 text-ivory font-nav text-xs uppercase tracking-[0.18em] hover:border-gold hover:text-gold transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      <AlternatingShowcase
        items={corporateServices}
        sectionLabel="Corporate Production Capabilities"
        intro="A coordinated production partner for clear communication, polished staging, dependable technical execution, and memorable corporate experiences."
      />
    </div>
  )
}
