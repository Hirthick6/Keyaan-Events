import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { rentalEquipment } from '../data/productionServices'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { siteConfig } from '../data/siteConfig'
import AlternatingShowcase from '../components/sections/AlternatingShowcase'

export default function Rentals() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''))
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150)
      }
    }
  }, [hash])

  return (
    <div className="bg-ivory text-charcoal">
      {/* Dark Hero */}
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 bg-deep-charcoal text-ivory overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55"
          style={{ backgroundImage: "url('/images/optimized/360-rotating-camera-rental/1.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-charcoal/70 via-deep-charcoal/45 to-deep-charcoal/80" />

        <div className="relative container-luxury px-6 lg:px-10 text-center max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-4">
            Chennai · Madurai · Tamil Nadu
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-wide text-ivory mb-6">
            Event Equipment Rentals
          </h1>
          <p className="text-body-lg text-ivory/90 max-w-2xl mx-auto leading-relaxed mb-8">
            From flex frames and 360° rotating cameras to professional LED walls, special effects, and event equipment, we provide rental solutions to support memorable celebrations and professional events across Tamil Nadu.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/check-availability"
              className="px-7 py-3.5 bg-gold text-deep-charcoal font-nav text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5BA78] transition-colors"
            >
              Check Equipment Availability
            </Link>
            <a
              href={getWhatsAppUrl(siteConfig.whatsapp, 'Hello Keyaan Events! I would like to enquire about Equipment Rentals.')}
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

      <div id="equipment-rentals">
        <AlternatingShowcase
          items={rentalEquipment}
          rental
          sectionLabel="Event Equipment & Effects"
          intro="Professional equipment supplied, installed, and operated by our technical crew for weddings, celebrations, conferences, concerts, and cultural programmes across Tamil Nadu."
        />
      </div>
    </div>
  )
}
