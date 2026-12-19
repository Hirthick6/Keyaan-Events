import { Link } from 'react-router-dom'
import { Tv, CheckCircle2, Camera, Phone, Award, Film } from 'lucide-react'
import { motion } from 'framer-motion'
import { realityShowCapabilities } from '../data/productionServices'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { siteConfig } from '../data/siteConfig'
import { InstagramIcon } from '../components/common/Icons'

const productionFormats = [
  'Music Reality Shows',
  'Dance Reality Shows',
  'Talent Competitions',
  'Family Entertainment Programmes',
  'Stage Competitions',
  'Award Ceremonies',
  'Live Audience Programmes',
]

export default function RealityShows() {
  return (
    <div className="bg-ivory text-charcoal">
      {/* Dark Hero */}
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 bg-deep-charcoal text-ivory overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('/images/optimized/live-media-camera-production/1.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-charcoal/85 via-deep-charcoal/75 to-deep-charcoal" />

        <div className="relative container-luxury px-6 lg:px-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold/40 bg-gold/10 text-gold text-xs uppercase tracking-[0.25em] mb-6">
            <Tv className="w-3.5 h-3.5" />
            Television &amp; Reality Show Production
          </div>
          <p className="text-caption uppercase tracking-[0.22em] text-ivory/70 mb-3">Reality Show Productions</p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-wide text-ivory mb-5">
            7 Years of Experience in Television &amp; Reality Show Production
          </h1>
          <p className="text-body-lg text-ivory/80 max-w-3xl mx-auto leading-relaxed mb-8">
            With seven years of hands-on experience in Zee Tamil reality show productions, Keyaan Events brings practical television production experience and multi-camera expertise to professional entertainment programmes, stage productions and live events.
          </p>
          <div className="flex flex-col items-center justify-center mb-8">
            <img src="/images/photographys/zeetamil.png" alt="Zee Tamil logo" className="h-16 sm:h-20 md:h-24 w-auto max-w-[240px] object-contain" loading="eager" decoding="async" />
            <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-ivory/70">Television Reality Show Production Experience</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/check-availability"
              className="px-7 py-3.5 bg-gold text-deep-charcoal font-nav text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5BA78] transition-colors"
            >
              Discuss Your Production
            </Link>
            <a
              href={getWhatsAppUrl(siteConfig.whatsapp, 'Hello Keyaan Events! I would like to discuss a Reality Show / Television Production.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 border border-ivory/30 text-ivory font-nav text-xs uppercase tracking-[0.18em] hover:border-gold hover:text-gold transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              WhatsApp Enquiry
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-12 h-12 border border-gold/45 text-gold hover:bg-gold hover:text-deep-charcoal transition-colors inline-flex items-center justify-center"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Experience & Capabilities */}
      <section className="section-padding">
        <div className="container-luxury px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <div className="relative border border-[#D8B77A]/40 bg-deep-charcoal p-2 shadow-lg">
                  <img
                    src="/images/optimized/live-media-camera-production/2.jpg"
                    alt="Keyaan Events multi-camera television production"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
                <p className="text-xs text-charcoal/60 mt-3 italic">
                  Independent production crew services backed by seven years of hands-on Tamil television reality show and stage production experience.
                </p>
              </motion.div>
            </div>

            <div className="lg:col-span-6">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold mb-3">
                  <Award className="w-4 h-4" />
                  Our Television Production Experience
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-light text-charcoal mb-5">
                  Multi-Camera &amp; Studio Production
                </h2>
                <p className="text-body text-charcoal/75 leading-relaxed mb-6">
                  Keyaan Events provides disciplined camera crew coordination, live video switching, and multi-camera coverage for reality shows, studio shoots, award ceremonies, and large-scale stage productions across Chennai, Madurai, and Tamil Nadu.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {realityShowCapabilities.map((cap) => (
                    <div key={cap} className="flex items-center gap-2.5 text-sm text-charcoal/85 bg-white/60 border border-[#D8B77A]/25 px-3.5 py-2.5">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Production Formats */}
      <section className="section-padding bg-[#F3ECE0] border-t border-[#D8B77A]/25">
        <div className="container-luxury px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold mb-2">
              <Film className="w-4 h-4" />
              Television &amp; Stage Formats
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-charcoal">
              Production Formats We Support
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
            {productionFormats.map((format) => (
              <div
                key={format}
                className="bg-white/80 border border-[#D8B77A]/35 px-5 py-4 flex items-center gap-3"
              >
                <Camera className="w-4 h-4 text-gold shrink-0" />
                <span className="font-serif text-lg text-charcoal">{format}</span>
              </div>
            ))}
          </div>

          {/* Main Enquiry CTA */}
          <div className="bg-deep-charcoal text-ivory p-8 sm:p-12 text-center border border-gold/30 max-w-4xl mx-auto">
            <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">
              PLANNING A REALITY SHOW OR TELEVISION PRODUCTION?
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl font-light text-ivory mb-4">
              Let&apos;s Coordinate Your Next Production
            </h3>
            <p className="text-body text-ivory/75 max-w-2xl mx-auto mb-8">
              Looking for experienced multi-camera production and technical support for your next television or reality show project? Connect with Keyaan Events to discuss your production requirements.
            </p>
            <Link
              to="/check-availability"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-deep-charcoal font-nav text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5BA78] transition-colors"
            >
              DISCUSS YOUR PRODUCTION
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
