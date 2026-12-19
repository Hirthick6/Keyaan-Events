import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Monitor, Tv, Package, ArrowRight, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { ledWallServices, rentalEquipment, realityShowCapabilities } from '../../data/productionServices'
import { getServiceWhatsAppUrl } from '../../utils/whatsapp'
import { siteConfig } from '../../data/siteConfig'
import { WhatsAppIcon } from '../common/Icons'
import SlideshowImage from '../common/SlideshowImage'

export default function ProductionHighlights() {
  return (
    <>
      {/* 1. LED Wall & Event Production Section */}
      <section className="section-padding bg-ivory border-t border-[#D8B77A]/20">
        <div className="container-luxury px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold mb-3">
                  <Monitor className="w-4 h-4" />
                  Chennai · Madurai · All Over Tamil Nadu
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-charcoal">
                  LED Wall &amp; Event Production
                </h2>
              </div>
              <Link
                to="/services/led-wall"
                className="inline-flex items-center gap-2 text-xs font-nav uppercase tracking-[0.18em] text-gold hover:text-charcoal transition-colors shrink-0"
              >
                Explore All LED Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ledWallServices.map((item) => (
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} key={item.id}>
                <div className="bg-white/75 border border-[#D8B77A]/30 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
                  <div className="aspect-[16/10] overflow-hidden bg-deep-charcoal">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-gold mb-1">{item.subtitle}</p>
                    <h3 className="font-serif text-2xl text-charcoal mb-2">{item.title}</h3>
                    <p className="text-body-sm text-charcoal/75 leading-relaxed flex-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Equipment Rentals Section */}
      <section className="section-padding bg-[#F3ECE0] border-t border-[#D8B77A]/25">
        <div className="container-luxury px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold mb-3">
                  <Package className="w-4 h-4" />
                  Event Equipment &amp; Effects
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-charcoal">
                  Equipment Rentals
                </h2>
              </div>
              <Link
                to="/rentals"
                className="inline-flex items-center gap-2 text-xs font-nav uppercase tracking-[0.18em] text-gold hover:text-charcoal transition-colors shrink-0"
              >
                View All Rentals
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-6">
            {rentalEquipment.slice(0, 5).map((item) => (
              <HomepageRentalCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Reality Show & Multi-Camera Production Section */}
      <section className="section-padding bg-deep-charcoal text-ivory">
        <div className="container-luxury px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <div className="border border-gold/40 p-2 bg-black/30">
                  <img
                    src="/images/optimized/live-media-camera-production/2.jpg"
                    alt="Multi-camera television and reality show production setup"
                    width="1200"
                    height="900"
                    className="w-full aspect-[4/3] object-cover"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            </div>
            <div className="lg:col-span-7">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold mb-3">
                  <Tv className="w-4 h-4" />
                  7+ Years Broadcast &amp; Stage Experience
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ivory mb-5">
                  Reality Show &amp; Multi-Camera Production
                </h2>
                <p className="text-body text-ivory/75 leading-relaxed mb-6">
                  With seven years of hands-on experience in Zee Tamil reality show productions, Keyaan Events brings practical television production experience and multi-camera expertise to entertainment programmes, stage productions, and live events.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {realityShowCapabilities.slice(0, 6).map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-sm text-ivory/85">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/reality-shows"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold text-deep-charcoal font-nav text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5BA78] transition-colors"
                >
                  Explore Reality Show Production
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function HomepageRentalCard({ item }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex"
    >
      <div className="bg-white/80 border border-[#D8B77A]/35 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col w-full">
        <div className="aspect-[16/10] overflow-hidden bg-deep-charcoal">
          <SlideshowImage
            images={item.images}
            fallbackImage={item.image}
            alt={item.title}
            paused={hovered}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-serif text-2xl text-charcoal mb-2">{item.title}</h3>
          <p className="text-body-sm text-charcoal/75 leading-relaxed mb-5 flex-1">
            {item.shortDescription}
          </p>
          <a
            href={getServiceWhatsAppUrl(item.title, siteConfig.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#25D366] text-white font-nav text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#22c55e] transition-colors rounded-sm shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current" />
            <span>WHATSAPP ENQUIRY</span>
          </a>
        </div>
      </div>
    </motion.div>
  )
}
