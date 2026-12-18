import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CheckCircle2, ShieldAlert, ArrowRight, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { rentalEquipment } from '../data/productionServices'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { siteConfig } from '../data/siteConfig'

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
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1400&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-charcoal/80 via-deep-charcoal/70 to-deep-charcoal" />

        <div className="relative container-luxury px-6 lg:px-10 text-center max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-4">
            Chennai · Madurai · Tamil Nadu
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-wide text-ivory mb-6">
            Event Equipment Rentals
          </h1>
          <p className="text-body-lg text-ivory/75 max-w-2xl mx-auto leading-relaxed mb-8">
            Flex frames, 360° rotating cameras, stage pyrotechnics, paper blast cannons, and modular LED walls — delivered and operated by our experienced technical crew.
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

      {/* Equipment Rental Cards */}
      <section className="section-padding">
        <div className="container-luxury px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rentalEquipment.map((item) => (
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} key={item.id}>
                <div
                  id={item.id}
                  className="bg-white/75 border border-[#D8B77A]/35 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-deep-charcoal">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="font-serif text-2xl text-charcoal mb-2">{item.title}</h2>
                    <p className="text-body-sm text-charcoal/80 leading-relaxed mb-3">
                      {item.shortDescription}
                    </p>
                    <p className="text-xs text-charcoal/65 leading-relaxed mb-5 flex-1">
                      {item.details}
                    </p>

                    <ul className="space-y-2 mb-5">
                      {item.specs.map((spec) => (
                        <li key={spec} className="flex items-center gap-2 text-xs text-charcoal/80">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>

                    {item.safetyNote && (
                      <div className="mb-5 p-3 bg-amber-50/80 border border-amber-300/60 text-[11px] text-amber-900 flex items-start gap-2">
                        <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <span>{item.safetyNote}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <Link
                        to="/check-availability"
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border border-charcoal/20 text-charcoal font-nav text-[11px] uppercase tracking-[0.12em] hover:bg-charcoal hover:text-ivory transition-colors"
                      >
                        Availability
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                      <a
                        href={getWhatsAppUrl(siteConfig.whatsapp, `Hello Keyaan Events! I would like to enquire about ${item.title} availability.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#25D366] text-white font-nav text-[11px] uppercase tracking-[0.12em] hover:bg-[#22c55e] transition-colors"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
