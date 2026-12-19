import { Link } from 'react-router-dom'
import { Video, Layers, Mic2, MonitorPlay, ArrowRight, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { siteConfig } from '../data/siteConfig'

const productionPillars = [
  {
    icon: Video,
    title: 'Multi-Camera Event Coverage',
    description:
      'Professional multi-camera coverage for weddings, cultural programmes, conferences, and corporate events. Our coordinated camera setups capture important moments from multiple angles to deliver comprehensive event coverage.',
    image: '/images/optimized/live-media-camera-production/1.jpg',
  },
  {
    icon: MonitorPlay,
    title: 'Live Stage & Event Coverage',
    description:
      'Professional live event filming and coverage for wedding celebrations, award ceremonies, cultural programmes, stage performances, and special occasions. Capture every important moment with engaging visual storytelling.',
    image: '/images/optimized/live-media-camera-production/2.jpg',
  },
  {
    icon: Layers,
    title: 'Stage, Lighting & Technical Production',
    description:
      'Complete stage production solutions, including stage setup, decorative lighting, audio-visual coordination, technical equipment, and on-site production support for memorable events.',
    image: '/images/optimized/live-media-camera-production/3.jpg',
  },
  {
    icon: Mic2,
    title: 'Corporate Video & Broadcast Production',
    description:
      'Professional video production for corporate discussions, interviews, panel sessions, business presentations, conferences, and live broadcast-style recordings. Our coordinated camera setups capture clear and professional visual content.',
    image: '/images/optimized/live-media-camera-production/4.jpg',
  },
]

export default function LiveProduction() {
  return (
    <div className="bg-ivory text-charcoal">
      {/* Dark Hero */}
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 bg-deep-charcoal text-ivory overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('/images/optimized/live-media-camera-production/1.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-charcoal/80 via-deep-charcoal/70 to-deep-charcoal" />

        <div className="relative container-luxury px-6 lg:px-10 text-center max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-4">
            Chennai · Madurai · Tamil Nadu
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-wide text-ivory mb-6">
            Live &amp; Multi-Camera Production
          </h1>
          <p className="text-body-lg text-ivory/75 max-w-2xl mx-auto leading-relaxed mb-8">
            Broadcast-grade multi-camera setups, live switching, stage technical production, and corporate event execution backed by 7 years of field experience.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/check-availability"
              className="px-7 py-3.5 bg-gold text-deep-charcoal font-nav text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5BA78] transition-colors"
            >
              Book Production Team
            </Link>
            <a
              href={getWhatsAppUrl(siteConfig.whatsapp, 'Hello Keyaan Events! I would like to enquire about Live & Multi-Camera Production.')}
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

      {/* Pillars */}
      <section className="section-padding">
        <div className="container-luxury px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {productionPillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} key={pillar.title}>
                  <div className="bg-white/75 border border-[#D8B77A]/35 p-8 h-full flex flex-col">
                    <div className="aspect-[16/9] -mx-8 -mt-8 mb-7 overflow-hidden bg-deep-charcoal">
                      <img src={pillar.image} alt={pillar.title} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div className="w-12 h-12 border border-gold/40 bg-gold/10 flex items-center justify-center text-gold mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="font-serif text-2xl text-charcoal mb-3">{pillar.title}</h2>
                    <p className="text-body-sm text-charcoal/75 leading-relaxed mb-6 flex-1">
                      {pillar.description}
                    </p>
                    <Link
                      to="/check-availability"
                      className="inline-flex items-center gap-2 text-xs font-nav uppercase tracking-[0.15em] text-gold hover:text-charcoal transition-colors"
                    >
                      Request Production Quote
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
