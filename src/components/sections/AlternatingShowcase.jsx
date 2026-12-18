import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { getWhatsAppUrl } from '../../utils/whatsapp'
import { siteConfig } from '../../data/siteConfig'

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
          {items.map((item, index) => {
            const Icon = item.icon
            const description = rental ? item.details : item.description
            const enquiry = `Hello Keyaan Events! I would like to enquire about ${item.title}.`

            return (
              <motion.article
                key={item.id || item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
                id={item.id}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center"
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-deep-charcoal border border-[#D8B77A]/35 shadow-luxury group">
                    <img
                      src={item.image}
                      alt={item.title}
                      width="1200"
                      height="900"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : undefined}
                      decoding="async"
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
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                      {item.features.map((feature) => (
                        <li key={feature} className={`flex items-start gap-2 text-sm ${dark ? 'text-ivory/80' : 'text-charcoal/80'}`}>
                          <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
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
                      to={item.ctaPath || '/check-availability'}
                      className="inline-flex items-center justify-center gap-2 bg-gold px-5 py-3 text-xs font-nav uppercase tracking-[0.14em] text-deep-charcoal hover:bg-[#E5BA78] transition-colors"
                    >
                      {rental ? 'Check Availability' : 'Request a Quote'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={getWhatsAppUrl(siteConfig.whatsapp, enquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 border px-5 py-3 text-xs font-nav uppercase tracking-[0.14em] transition-colors ${dark ? 'border-ivory/30 text-ivory hover:border-gold hover:text-gold' : 'border-charcoal/20 text-charcoal hover:bg-charcoal hover:text-ivory'}`}
                    >
                      WhatsApp Enquiry
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
