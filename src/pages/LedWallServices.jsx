import { Link } from 'react-router-dom'
import { Phone, Monitor } from 'lucide-react'
import { ledWallServices } from '../data/productionServices'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { siteConfig } from '../data/siteConfig'
import AlternatingShowcase from '../components/sections/AlternatingShowcase'

export default function LedWallServices() {
  return (
    <div className="bg-ivory text-charcoal">
      {/* Dark Hero */}
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 bg-deep-charcoal text-ivory overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('/images/photographys/led-wall-rental/1.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-charcoal/80 via-deep-charcoal/70 to-deep-charcoal" />

        <div className="relative container-luxury px-6 lg:px-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold/40 bg-gold/10 text-gold text-xs uppercase tracking-[0.25em] mb-6">
            <Monitor className="w-3.5 h-3.5" />
            All Over Tamil Nadu · Chennai & Madurai
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-wide text-ivory mb-6">
            LED Wall Services &amp; Stage Displays
          </h1>
          <p className="text-body-lg text-ivory/75 max-w-2xl mx-auto leading-relaxed mb-8">
            High-brightness indoor and outdoor LED video walls with seamless installation, transport, and experienced technical operators across Chennai, Madurai, and Tamil Nadu.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/check-availability"
              className="px-7 py-3.5 bg-gold text-deep-charcoal font-nav text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5BA78] transition-colors"
            >
              Check Availability
            </Link>
            <a
              href={getWhatsAppUrl(siteConfig.whatsapp, 'Hello Keyaan Events! I would like to enquire about LED Wall Services.')}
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
        items={ledWallServices}
        sectionLabel="Visual Production · Tailored LED Configurations"
        intro="From grand South Indian wedding mandapams to corporate conferences and open-air cultural stages, every display is sized, calibrated, installed, and operated for the venue."
      />
    </div>
  )
}
