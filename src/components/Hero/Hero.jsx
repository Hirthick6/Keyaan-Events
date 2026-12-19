import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import { heroSlides as staticHeroSlides } from '../../data/stories'
import { useWebsiteData } from '../../hooks/useWebsiteData'

const SLIDE_DURATION = 2500 // Automatically changes every 2.5 seconds

const hasValidImage = (slide) => typeof slide?.image === 'string' && slide.image.trim().length > 0
const slideKey = (slide, index) => String(slide?.id ?? slide?.image ?? index)

export default function Hero() {
  const { heroSlides: dynamicSlides, settings = {} } = useWebsiteData()
  const sourceSlides = (Array.isArray(dynamicSlides) && dynamicSlides.length > 0) ? dynamicSlides : staticHeroSlides
  const [broken, setBroken] = useState({})
  const [current, setCurrent] = useState(0)

  const touchStartX = useRef(null)

  const heroSlides = useMemo(
    () => sourceSlides.filter((slide, index) => hasValidImage(slide) && !broken[slideKey(slide, index)]),
    [sourceSlides, broken]
  )

  const safeCurrent = heroSlides.length === 0 ? 0 : ((current % heroSlides.length) + heroSlides.length) % heroSlides.length
  const slide = heroSlides[safeCurrent] || null

  // Preload first, second, and next slide images so transitions never stall or flash
  useEffect(() => {
    if (heroSlides.length <= 1) return
    const preloadIndexes = new Set([0, 1, (safeCurrent + 1) % heroSlides.length])
    preloadIndexes.forEach((idx) => {
      const src = heroSlides[idx]?.image
      if (src) {
        const img = new Image()
        img.src = src
      }
    })
  }, [heroSlides, safeCurrent])

  useEffect(() => {
    if (current !== safeCurrent) setCurrent(safeCurrent)
  }, [current, safeCurrent])

  const nextSlide = useCallback(() => {
    setCurrent((prev) => {
      if (heroSlides.length <= 1) return 0
      return (prev + 1) % heroSlides.length
    })
  }, [heroSlides.length])

  const prevSlide = useCallback(() => {
    setCurrent((prev) => {
      if (heroSlides.length <= 1) return 0
      return (prev - 1 + heroSlides.length) % heroSlides.length
    })
  }, [heroSlides.length])

  // Continuous automatic slideshow loop (2.5s)
  useEffect(() => {
    if (heroSlides.length <= 1) return undefined
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length)
    }, SLIDE_DURATION)
    return () => window.clearInterval(timer)
  }, [heroSlides.length])

  const markBroken = useCallback((key) => {
    setBroken((prev) => (prev[key] ? prev : { ...prev, [key]: true }))
  }, [])

  // Mobile Touch Swipe Handling
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || heroSlides.length <= 1) return
    const touchEndX = e.changedTouches[0].clientX
    const diffX = touchStartX.current - touchEndX
    if (Math.abs(diffX) > 40) {
      if (diffX > 0) {
        nextSlide()
      } else {
        prevSlide()
      }
    }
    touchStartX.current = null
  }

  // Never render an empty hero or text-only slide.
  if (heroSlides.length === 0 || !slide) return null

  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden select-none bg-deep-black"
      aria-label="Hero Showcase Automatic Slideshow"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Stack with Continuous Automatic Crossfade */}
      <div className="absolute inset-0 pointer-events-none">
        {heroSlides.map((s, index) => {
          const key = slideKey(s, index)
          const isActive = index === safeCurrent
          return (
            <motion.div
              key={key}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1.05 : 1,
              }}
              transition={{
                opacity: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
                scale: { duration: 2.5, ease: 'easeOut' },
              }}
              className="absolute inset-0 overflow-hidden"
              style={{
                zIndex: isActive ? 2 : 1,
              }}
              aria-hidden={!isActive}
            >
              <img
                src={s.image}
                alt={s.alt || s.title || 'Keyaan Events showcase'}
                className="w-full h-full object-cover object-center"
                style={{ objectPosition: s.objectPosition || 'center center' }}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                {...(index === 0 ? { fetchpriority: 'high' } : {})}
                onError={() => markBroken(key)}
              />
            </motion.div>
          )
        })}
      </div>

      {/* Luxury Cinematic Gradient Overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(20, 14, 10, 0.35) 0%, rgba(20, 14, 10, 0.12) 40%, rgba(15, 10, 8, 0.65) 100%)',
        }}
      />

      {/* Manual Navigation Arrows */}
      {heroSlides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full items-center justify-center bg-black/35 hover:bg-black/60 text-ivory/80 hover:text-champagne border border-champagne/30 hover:border-champagne backdrop-blur-md transition-all duration-300 shadow-luxury group"
          >
            <ChevronLeft className="w-6 h-6 transition-transform duration-300 group-hover:-translate-x-0.5" />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full items-center justify-center bg-black/35 hover:bg-black/60 text-ivory/80 hover:text-champagne border border-champagne/30 hover:border-champagne backdrop-blur-md transition-all duration-300 shadow-luxury group"
          >
            <ChevronRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </>
      )}

      {/* Main Content Area */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6 z-20">
        <div className="w-full max-w-4xl mx-auto px-2 sm:px-4">
            {/* Decorative Gold Accent Line */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '4.5rem' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="h-[1.5px] bg-[#D8B77A] mx-auto mb-5 sm:mb-7"
            />

            {/* Slide Title */}
            {slide.title && (
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-serif text-[2rem] sm:text-5xl md:text-6xl lg:text-7xl font-light text-ivory tracking-wide leading-[1.18] mb-4 sm:mb-6 max-w-3xl mx-auto break-words drop-shadow-[0_2px_14px_rgba(0,0,0,0.7)]"
              >
                {slide.title}
              </motion.h1>
            )}

            {/* Subtitle */}
            {slide.subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="font-sans text-xs sm:text-sm md:text-base text-ivory/95 tracking-[0.14em] sm:tracking-[0.2em] uppercase font-light mb-8 sm:mb-10 max-w-2xl mx-auto drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)]"
              >
                {slide.subtitle}
              </motion.p>
            )}

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full max-w-md sm:max-w-none mx-auto"
            >
              <Link
                to={slide.primaryButtonLink || settings.ctaButtonLink || settings.bookingButtonLink || '/check-availability'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-muted-gold text-deep-black font-nav text-xs uppercase tracking-[0.16em] font-semibold hover:bg-gold-light hover:-translate-y-0.5 transition-all duration-300 shadow-md border border-champagne/40"
              >
                <span>{slide.primaryButtonText || settings.ctaButtonText || settings.bookingButtonText || 'Check Date Availability'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={slide.explorePath || '/portfolio'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-ivory/80 text-ivory font-nav text-xs uppercase tracking-[0.16em] font-semibold hover:bg-ivory/20 hover:border-ivory transition-all duration-300 backdrop-blur-sm"
              >
                {slide.exploreText || 'Explore Photography'}
              </Link>
            </motion.div>
        </div>
      </div>

      {/* Subtle Slide Indicators */}
      {heroSlides.length > 1 && (
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex items-center gap-2 z-30">
          {heroSlides.map((s, idx) => (
            <button
              key={slideKey(s, idx)}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === safeCurrent
                  ? 'w-6 bg-[#D8B77A]'
                  : 'w-1.5 bg-ivory/40 hover:bg-ivory/75'
              }`}
            />
          ))}
        </div>
      )}

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none z-20 text-ivory/50">
        <span className="text-[8px] uppercase tracking-[0.25em] font-nav font-medium">
          SCROLL TO EXPLORE
        </span>
        <div className="w-[1px] h-4 bg-gradient-to-b from-[#D8B77A] to-transparent animate-pulse" />
      </div>

    </section>
  )
}
