import { Link } from 'react-router-dom'
import { Sparkles, ArrowRight, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { eventManagementServices } from '../data/productionServices'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { siteConfig } from '../data/siteConfig'

export default function EventManagement() {
  return (
    <div className="bg-ivory text-charcoal">
      {/* Dark Hero */}
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 bg-deep-charcoal text-ivory overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1400&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-charcoal/80 via-deep-charcoal/70 to-deep-charcoal" />

        <div className="relative container-luxury px-6 lg:px-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold/40 bg-gold/10 text-gold text-xs uppercase tracking-[0.25em] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Chennai · Madurai · Tamil Nadu
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-wide text-ivory mb-6">
            Complete Event Management
          </h1>
          <p className="text-body-lg text-ivory/75 max-w-2xl mx-auto leading-relaxed mb-8">
            End-to-end planning, stage decoration, technical production, and celebration coordination for weddings, family milestones, cultural programmes, and corporate events.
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

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-luxury px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-caption uppercase tracking-[0.25em] text-gold mb-3">Making Every Event Memorable</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-charcoal mb-4">
                Celebrations &amp; Corporate Productions
              </h2>
              <p className="text-body text-charcoal/70">
                Thoughtful design, reliable execution, and seamless coordination across every stage of your event.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {eventManagementServices.map((service) => (
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} key={service.id}>
                <div className="bg-white/70 border border-[#D8B77A]/30 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
                  <div className="aspect-[4/3] overflow-hidden bg-deep-charcoal">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-serif text-xl text-charcoal mb-2">{service.title}</h3>
                    <p className="text-body-sm text-charcoal/75 leading-relaxed mb-4 flex-1">
                      {service.description}
                    </p>
                    <Link
                      to="/check-availability"
                      className="inline-flex items-center gap-1.5 text-xs font-nav uppercase tracking-[0.15em] text-gold hover:text-charcoal transition-colors"
                    >
                      Check Availability
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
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
