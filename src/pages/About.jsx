import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Camera, Heart, Award, Sparkles,
  Calendar, ArrowRight, Eye, Sun, Film, Users, Palette
} from 'lucide-react'
import { stats as fallbackStats } from '../data/stories'
import { siteConfig } from '../data/siteConfig'
import { useWebsiteData } from '../hooks/useWebsiteData'

const fallbackPhotographyPillars = [
  {
    icon: Heart,
    title: 'Authentic Photography & Storytelling',
    desc: 'Capturing genuine emotions, celebrations, and unforgettable moments.',
  },
  {
    icon: Eye,
    title: 'Creative Direction & Composition',
    desc: 'Thoughtful framing, artistic vision, and professional visual presentation.',
  },
  {
    icon: Sun,
    title: 'Natural Lighting & Cinematic Quality',
    desc: 'Beautiful lighting, balanced colours, and refined image editing.',
  },
  {
    icon: Sparkles,
    title: 'Wedding & Cultural Photography',
    desc: 'Preserving Tamil wedding traditions, rituals, family celebrations, and cultural heritage.',
  },
  {
    icon: Camera,
    title: 'Model & Fashion Shoots',
    desc: 'Professional portfolios, fashion photography, editorial shoots, and creative portraits.',
  },
  {
    icon: Users,
    title: 'Event & Corporate Photography',
    desc: 'Capturing conferences, business gatherings, celebrations, and important occasions.',
  },
  {
    icon: Film,
    title: 'Professional Videography & Multi-Camera Production',
    desc: 'High-quality video coverage, coordinated camera operations, and live production.',
  },
  {
    icon: Palette,
    title: 'Creative Editing & Final Delivery',
    desc: 'Carefully edited photographs and videos with consistent quality and professional presentation.',
  },
]

const pillarIcons = [Heart, Eye, Sun, Sparkles, Camera, Users, Film, Palette]

const fallbackFaqs = [
  {
    q: 'What services does Keyaan Events provide?',
    a: 'Keyaan Events offers professional photography, wedding photography, model and fashion shoots, event management, corporate event production, LED wall services, live multi-camera production, and specialized equipment rentals.',
  },
  {
    q: 'Which locations do you serve?',
    a: 'We primarily serve Chennai, Madurai, and other locations across Tamil Nadu. Projects outside these areas can also be discussed based on requirements.',
  },
  {
    q: 'Can I book photography and event management together?',
    a: 'Yes. You can combine photography, videography, event planning, stage arrangements, LED wall services, and production support according to your event requirements.',
  },
  {
    q: 'Do you provide corporate event and live production services?',
    a: 'Yes. We provide corporate event arrangements, stage production, lighting, sound, LED displays, professional camera operators, and multi-camera live production.',
  },
  {
    q: 'Do you provide equipment rentals?',
    a: 'Yes. Our rental services include LED walls, flex frames, 360° rotating cameras, pyrotechnic equipment, and paper blast and confetti equipment, subject to availability.',
  },
  {
    q: 'Can I book a professional model or fashion shoot?',
    a: 'Yes. We offer model portfolio photography, fashion shoots, creative portraits, editorial photography, and commercial photography.',
  },
  {
    q: 'How can I enquire about your services?',
    a: "You can contact Keyaan Events through our website's Check Availability page or WhatsApp Enquiry option. Share your event details and requirements, and our team can discuss the suitable services with you.",
  },
]

export default function About() {
  const { about = {}, studio = {} } = useWebsiteData()

  const stats = (about.stats && about.stats.length > 0) ? about.stats : fallbackStats
  const pillars = (about.pillars && about.pillars.length > 0) ? about.pillars : fallbackPhotographyPillars
  const faqs = (about.faqs && about.faqs.length > 0) ? about.faqs : fallbackFaqs

  const heroBadge = about.heroBadge || 'ABOUT KEYAAN EVENTS'
  const heroTitle = about.heroTitle || 'Complete Photography, Events & Production'
  const heroDescription = about.heroDescription || 'Keyaan Events is a complete photography, event management, event production, and equipment rental company, delivering memorable experiences with creative planning and professional execution.'

  const storyBadge = about.storyBadge || '01 — OUR STORY'
  const storyTitle = about.storyTitle || 'A Complete Event & Production Partner'
  const storyP1 = about.storyParagraph1 || `${studio.name || siteConfig.studioName} is a complete photography, event management, event production, and equipment rental company serving Chennai, Madurai, and across Tamil Nadu. We bring together creative storytelling, thoughtful planning, and technical execution to make every occasion seamless and memorable.`
  const storyP2 = about.storyParagraph2 || 'From weddings and celebrations to corporate events, LED wall setups, multi-camera production, and equipment rentals, our team handles every detail with care. We focus on meaningful moments, smooth coordination, and professional results that clients can trust.'
  const storyImage = about.storyImage || '/images/optimized/wedding-photography/4.jpg'
  const storyQuote = about.storyQuote || 'Making every event memorable.'

  const photographerBadge = about.photographerBadge || '02 — MEET THE FOUNDER'
  const photographerHeadline = about.photographerHeadline || 'Founded by Suresh'
  const photographerName = about.photographerName || 'Suresh'
  const photographerRole = about.photographerRole || 'Founder'
  const photographerImage = about.photographerImage || '/images/founder.png'
  const photographerBio1 = about.photographerBio1 || 'Suresh founded Keyaan Events with a clear vision: to offer clients a trusted team for photography, event management, event production, and equipment rentals under one roof. His hands-on approach and commitment to quality shape every project the company delivers.'
  const photographerBio2 = about.photographerBio2 || 'With a focus on planning, creativity, and reliable execution, Suresh leads Keyaan Events in creating memorable weddings, celebrations, and productions. The goal is simple—make every event smooth, meaningful, and professionally handled from start to finish.'
  const photographerQuote = about.photographerQuote || "Every event deserves careful planning, honest service, and memories that last."
  return (
    <div className="bg-ivory">
      {/* About Hero */}
      <section
        className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden text-center border-b border-[#D8B77A]/35"
        style={{
          background: `
            radial-gradient(ellipse 95% 65% at 50% -10%, rgba(220, 160, 90, 0.32) 0%, transparent 65%),
            radial-gradient(ellipse 75% 55% at 92% 35%, rgba(195, 130, 65, 0.24) 0%, transparent 60%),
            radial-gradient(ellipse 75% 55% at 8% 70%, rgba(175, 110, 50, 0.22) 0%, transparent 60%),
            linear-gradient(175deg, #1C0F08 0%, #2B170E 20%, #3E2416 45%, #4A2B1A 55%, #351C11 82%, #1A0D07 100%)
          `,
        }}
      >
        <div className="container-luxury px-6 max-w-4xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-caption uppercase tracking-[0.25em] text-[#E5BA78] font-sans font-semibold mb-3.5 drop-shadow-[0_1px_8px_rgba(229,186,120,0.35)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E5BA78]" />
            <span>{heroBadge}</span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] text-[#FAF4EA] font-light tracking-wide mb-5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] leading-[1.14]"
          >
            {heroTitle}
          </motion.h1>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '4.5rem' }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-[2px] bg-gradient-to-r from-transparent via-[#E5BA78] to-transparent mx-auto mb-5"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[#FAF4EA]/90 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
          >
            {heroDescription}
          </motion.p>
        </div>
      </section>

      {/* 01: Our Story */}
      <section className="section-padding bg-ivory border-b border-champagne/40">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-caption uppercase tracking-[0.2em] text-muted-gold font-nav font-semibold block mb-3">
                {storyBadge}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal font-light leading-tight mb-6">
                {storyTitle}
              </h2>
              <p className="text-warm-brown/85 text-body-md leading-relaxed mb-5 font-light">
                {storyP1}
              </p>
              <p className="text-warm-brown/85 text-body-md leading-relaxed mb-8 font-light">
                {storyP2}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-champagne/60">
                {stats.map((stat, i) => (
                  <div key={i}>
                    <span className="font-serif text-3xl md:text-4xl text-charcoal font-medium block">
                      {stat.value}
                    </span>
                    <span className="text-xs text-warm-brown/60 uppercase tracking-wider font-nav mt-1 block">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 overflow-hidden shadow-luxury border-4 border-ivory">
                <img
                  src={storyImage}
                  alt={storyTitle}
                  className="w-full h-[520px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 z-20 bg-ivory p-6 shadow-luxury max-w-xs border border-champagne/60 hidden sm:block">
                <p className="font-serif italic text-lg text-charcoal mb-2">
                  "{storyQuote}"
                </p>
                <p className="text-caption text-muted-gold uppercase tracking-widest font-nav font-semibold">
                  {studio.name || siteConfig.studioName}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02: Meet the Photographer */}
      <section className="section-padding bg-[#F5EEE3]/60 border-b border-[#D8B77A]/20">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="relative z-10 overflow-hidden shadow-luxury border-4 border-ivory">
                <img
                  src={photographerImage}
                  alt={photographerName}
                  className="w-full h-[520px] object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 z-20 bg-deep-charcoal text-ivory p-6 shadow-luxury max-w-xs border border-ivory/10 hidden sm:block">
                <p className="font-serif text-lg text-champagne mb-1">
                  {photographerName}
                </p>
                <p className="text-caption text-ivory/60 uppercase tracking-widest font-nav">
                  {photographerRole}
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-caption uppercase tracking-[0.2em] text-muted-gold font-nav font-semibold block mb-3">
                {photographerBadge}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal font-light leading-tight mb-6">
                {photographerHeadline}
              </h2>
              <p className="text-warm-brown/85 text-body-md leading-relaxed mb-4 font-light">
                {photographerBio1}
              </p>
              <p className="text-warm-brown/85 text-body-md leading-relaxed mb-4 font-light">
                {photographerBio2}
              </p>
              <div className="p-4 bg-ivory border-l-2 border-muted-gold mb-6">
                <p className="text-charcoal/80 text-body-sm italic font-serif">
                  "{photographerQuote}"
                </p>
                <span className="text-caption text-muted-gold uppercase tracking-wider font-nav font-semibold block mt-2">
                  — {photographerName}, {photographerRole}
                </span>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 bg-muted-gold text-deep-black font-nav text-xs uppercase tracking-[0.16em] font-semibold hover:bg-gold-light transition-all duration-300 shadow-sm"
              >
                <span>Get In Touch With {photographerName}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>


            {/* 03: Our Creative Approach */}
      <section className="section-padding bg-ivory border-b border-champagne/40">
        <div className="container-luxury">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-caption uppercase tracking-[0.2em] text-muted-gold font-nav font-semibold block mb-3">
              03 — OUR CREATIVE APPROACH
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-light">
              Creativity, Precision &amp; Memorable Experiences
            </h2>
            <div className="w-16 h-[1px] bg-champagne mx-auto mt-4 mb-4" />
            <p className="text-warm-brown/75 text-body-sm font-light leading-relaxed">
              At Keyaan Events, we combine creative vision, professional photography, thoughtful event planning, and technical expertise to deliver exceptional experiences. From capturing genuine emotions to producing spectacular events, we focus on quality, creativity, and attention to every detail.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon || pillarIcons[i % pillarIcons.length] || Heart
              return (
                <div
                  key={i}
                  className="bg-[#F5EEE3]/40 p-7 md:p-8 border border-champagne/70 hover:border-muted-gold transition-all duration-300 h-full flex flex-col"
                >
                  <div className="w-12 h-12 rounded-full bg-champagne/30 text-muted-gold flex items-center justify-center mb-6 shrink-0 border border-[#D8B77A]/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl text-charcoal mb-3 leading-snug">{pillar.title}</h3>
                  <p className="text-warm-brown/80 text-body-sm font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

{/* Frequently Asked Questions */}
      <section className="section-padding bg-ivory border-b border-champagne/40">
        <div className="container-luxury max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-caption uppercase tracking-[0.2em] text-muted-gold font-nav font-semibold block mb-3">
              FREQUENTLY ASKED
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-light">
              Common Questions
            </h2>
            <div className="w-16 h-[1px] bg-champagne mx-auto mt-4" />
          </div>

          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="p-8 bg-[#F5EEE3]/40 border border-champagne/70 rounded-none hover:border-muted-gold transition-all duration-300"
              >
                <h3 className="font-serif text-xl text-charcoal mb-2">{faq.q}</h3>
                <p className="text-warm-brown/80 text-body-sm font-light leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

            {/* Call to Action */}
      <section className="section-padding bg-deep-charcoal text-ivory text-center">
        <div className="container-luxury max-w-3xl mx-auto px-6">
          <span className="text-caption uppercase tracking-[0.25em] text-champagne font-nav font-semibold block mb-3">
            START A CONVERSATION
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-ivory mb-6">
            Let's Make Your Next Event Memorable
          </h2>
          <p className="text-ivory/80 text-body-md font-light mb-10 leading-relaxed max-w-2xl mx-auto">
            Whether you are planning a wedding, organizing a corporate event, arranging a professional photoshoot, or looking for complete event production and rental solutions, Keyaan Events is ready to bring your vision to life.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/check-availability"
              className="inline-flex items-center justify-center px-9 py-4 bg-muted-gold text-deep-black font-nav font-semibold text-xs tracking-[0.16em] uppercase transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 shadow-sm"
            >
              Check Availability
            </Link>
            <Link
              to="/services/event-management"
              className="inline-flex items-center justify-center px-9 py-4 border border-ivory/50 text-ivory font-nav font-semibold text-xs tracking-[0.16em] uppercase hover:border-champagne hover:text-champagne transition-all duration-300"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
