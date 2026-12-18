import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, Phone, Monitor } from 'lucide-react'
import { motion } from 'framer-motion'
import { ledWallServices } from '../data/productionServices'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { siteConfig } from '../data/siteConfig'

export default function LedWallServices() {
  return (
    <div className="bg-ivory text-charcoal">
      {/* Dark Hero */}
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 bg-deep-charcoal text-ivory overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('/images/keyaan-led-banner.jpg')" }}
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

      {/* LED Wall Solutions Grid */}
      <section className="section-padding">
        <div className="container-luxury px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-caption uppercase tracking-[0.25em] text-gold mb-3">Visual Production</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-charcoal mb-4">
                Tailored LED Configurations for Every Venue
              </h2>
              <p className="text-body text-charcoal/70">
                From grand South Indian wedding mandapams to corporate conferences and open-air cultural stages.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ledWallServices.map((item) => (
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} key={item.id}>
                <div className="bg-white/70 border border-[#D8B77A]/30 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
                  <div className="aspect-[16/10] overflow-hidden bg-deep-charcoal">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-gold mb-1.5">{item.subtitle}</p>
                    <h3 className="font-serif text-2xl text-charcoal mb-3">{item.title}</h3>
                    <p className="text-body-sm text-charcoal/75 leading-relaxed mb-5 flex-1">
                      {item.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {item.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs text-charcoal/80">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={getWhatsAppUrl(siteConfig.whatsapp, `Hello Keyaan Events! I would like to enquire about ${item.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-3 border border-charcoal/20 text-charcoal font-nav text-xs uppercase tracking-[0.15em] hover:bg-charcoal hover:text-ivory transition-colors"
                    >
                      Enquire via WhatsApp
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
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
