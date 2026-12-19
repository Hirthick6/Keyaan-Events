import { useState } from 'react'
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { getServiceWhatsAppUrl } from '../../utils/whatsapp'
import { siteConfig } from '../../data/siteConfig'
import { WhatsAppIcon } from '../common/Icons'
import SlideshowImage from '../common/SlideshowImage'

export default function AlternatingShowcase({
  items,
  sectionLabel,
  intro,
  dark = false,
  rental = false,
}) {
  return (
    <section className={`section-padding ${dark ? 'bg-deep-charcoal text-ivory' : 'bg-ivory text-charcoal'}`}>
      <div className="container-luxury px-6 lg:px-10">
        {(sectionLabel || intro) && (
          <div className="max-w-2xl mx-auto text-center mb-16">
            {sectionLabel && (
              <p className="text-caption uppercase tracking-[0.25em] text-gold mb-3">{sectionLabel}</p>
            )}
            {intro && <p className={`${dark ? 'text-ivory/70' : 'text-charcoal/70'} text-body leading-relaxed`}>{intro}</p>}
          </div>
        )}

        <div className="space-y-20 lg:space-y-28">
          {items.map((item, index) => (
            <ShowcaseRow key={item.id || item.title} item={item} index={index} dark={dark} rental={rental} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ShowcaseRow({ item, index, dark, rental }) {
  const [hovered, setHovered] = useState(false)
  const Icon = item.icon
  const description = rental ? item.details : item.description

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      id={item.id}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center"
    >
      <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
        <div className="relative aspect-[4/3] overflow-hidden bg-deep-charcoal border border-[#D8B77A]/35 shadow-luxury group">
          <SlideshowImage
            images={item.images}
            fallbackImage={item.image}
            alt={item.title}
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : undefined}
            paused={hovered}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </div>

      <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
        <div className="flex items-center gap-3 mb-4">
          {Icon && <Icon className="w-4 h-4 text-gold" />}
          <span className="text-caption uppercase tracking-[0.22em] text-gold">
            {item.subtitle || `${rental ? 'Equipment Rental' : 'Service'} ${String(index + 1).padStart(2, '0')}`}
          </span>
        </div>
        <h2 className={`font-serif text-3xl md:text-4xl font-light leading-tight mb-5 ${dark ? 'text-ivory' : 'text-charcoal'}`}>
          {item.title}
        </h2>
        {rental && item.shortDescription && (
          <p className={`${dark ? 'text-ivory/85' : 'text-charcoal/85'} text-body-md font-medium leading-relaxed mb-3`}>
            {item.shortDescription}
          </p>
        )}
        <p className={`${dark ? 'text-ivory/70' : 'text-charcoal/70'} text-body-md leading-relaxed mb-6`}>
          {description}
        </p>

        {item.features?.length > 0 && (
          <div className={`mb-7 p-4 border ${dark ? 'border-gold/25 bg-black/20' : 'border-[#D8B77A]/40 bg-[#FAF6EE]'}`}>
            <p className="text-[11px] font-nav uppercase tracking-[0.18em] text-gold font-semibold mb-3">
              Services Included
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {item.features.map((feature) => (
                <li key={feature} className={`flex items-start gap-2 text-sm ${dark ? 'text-ivory/80' : 'text-charcoal/80'}`}>
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {rental && item.specs?.length > 0 && (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
            {item.specs.map((spec) => (
              <li key={spec} className={`flex items-start gap-2 text-sm ${dark ? 'text-ivory/80' : 'text-charcoal/80'}`}>
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        )}
        {rental && item.safetyNote && (
          <div className="mb-7 flex items-start gap-2 border border-amber-300/60 bg-amber-50/80 p-3 text-xs text-amber-900">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{item.safetyNote}</span>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <Link
            to="/check-availability"
            className="inline-flex items-center justify-center gap-2 bg-gold px-5 py-3 text-xs font-nav uppercase tracking-[0.14em] text-deep-charcoal hover:bg-[#E5BA78] transition-colors rounded-sm font-semibold"
          >
            <span>Check Availability</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <a
            href={getServiceWhatsAppUrl(item.title, siteConfig.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#22c55e] text-white px-5 py-3 text-xs font-nav uppercase tracking-[0.14em] font-semibold transition-colors rounded-sm shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current" />
            <span>WHATSAPP ENQUIRY</span>
          </a>
        </div>
      </div>
    </motion.article>
  )
}
