import { useState, useEffect } from 'react'

export default function SlideshowImage({
  images = [],
  fallbackImage = '',
  alt = '',
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fetchPriority,
  paused = false,
  intervalMs = 3000,
}) {
  const validImages = Array.isArray(images) && images.length > 0 ? images : fallbackImage ? [fallbackImage] : []
  const [activeIndex, setActiveIndex] = useState(0)

  // Preload all images in the slideshow to prevent flashing or blank frames
  useEffect(() => {
    if (validImages.length <= 1) return
    validImages.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [validImages])

  // Auto-advance every intervalMs unless paused or user prefers reduced motion
  useEffect(() => {
    if (validImages.length <= 1 || paused) return
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % validImages.length)
    }, intervalMs)

    return () => clearInterval(timer)
  }, [validImages.length, paused, intervalMs])

  if (validImages.length === 0) return null

  if (validImages.length === 1) {
    return (
      <img
        src={validImages[0]}
        alt={alt}
        width="1200"
        height="900"
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={className}
      />
    )
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      {validImages.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt={alt}
          width="1200"
          height="900"
          loading={idx === 0 ? loading : 'eager'}
          fetchPriority={idx === 0 ? fetchPriority : undefined}
          decoding="async"
          className={`${className} absolute inset-0 transition-opacity duration-700 ease-in-out ${
            idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        />
      ))}
    </div>
  )
}
