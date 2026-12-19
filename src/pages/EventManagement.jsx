import { Link } from 'react-router-dom'
import { Sparkles, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { eventManagementServices } from '../data/productionServices'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { siteConfig } from '../data/siteConfig'
import AlternatingShowcase from '../components/sections/AlternatingShowcase'

export default function EventManagement() {
  return (
    <div className="bg-ivory text-charcoal">
      {/* Dark Hero */}
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 bg-deep-charcoal text-ivory overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55"
          style={{ backgroundImage: "url('/images/optimized/event-management-india/4.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-charcoal/70 via-deep-charcoal/45 to-deep-charcoal/80" />

        <div className="relative container-luxury px-6 lg:px-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold/40 bg-gold/10 text-gold text-xs uppercase tracking-[0.25em] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Chennai · Madurai · Tamil Nadu
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-wide text-ivory mb-6">
            Complete Event Management
          </h1>
          <p className="text-body-lg text-ivory/90 max-w-2xl mx-auto leading-relaxed mb-8">
            From thoughtful planning and beautiful stage decoration to professional technical production and seamless coordination, Keyaan Events brings every celebration together with creativity and care.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/check-availability"
              className="px-7 py-3.5 bg-gold text-deep-charcoal font-nav text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5BA78] transition-colors"
            >
              Plan Your Event
            </Link>
            <a
              href={getWhatsAppUrl(siteConfig.whatsapp, 'Hello Keyaan Events! I would like to enquire about Event Management services.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 border border-ivory/30 text-ivory font-nav text-xs uppercase tracking-[0.18em] hover:border-gold hover:text-gold transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <AlternatingShowcase
        items={eventManagementServices}
        sectionLabel="Creating Seamless Events, From Planning to Celebration"
        intro="At Keyaan Events, we bring every celebration together through thoughtful planning, creative stage decoration, professional event arrangements, and coordinated execution. From venue preparation to event-day management, we focus on every detail to deliver a smooth and memorable experience."
      />
    </div>
  )
}
