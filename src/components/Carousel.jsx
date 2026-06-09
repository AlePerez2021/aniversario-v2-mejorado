import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export const SLIDES = [
  { src: '/nosotros.jpg', label: 'El primer momento',       sub: 'desde ese instante supe que todo cambiaría' },
  { src: '/ma1.jpg',      label: 'Contigo el tiempo vuela', sub: 'cada segundo a tu lado es un tesoro' },
  { src: '/ma2.jpg',      label: 'Mi lugar favorito',       sub: 'no hay lugar donde prefiera estar' },
  { src: '/yo1.jpg',      label: 'Cada momento a tu lado',  sub: 'construyendo recuerdos para siempre' },
  { src: '/yo2.jpg',      label: 'Nuestro amor infinito',   sub: 'y cada día te amo más' },
]

export function Carousel() {
  const [[page, dir], setPage] = useState([0, 0])
  const [paused, setPaused] = useState(false)
  const len = SLIDES.length
  const idx = ((page % len) + len) % len

  const go = useCallback((d) => setPage(([p]) => [p + d, d]), [])

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => go(1), 5000)
    return () => clearInterval(t)
  }, [go, paused])

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: 500 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <AnimatePresence custom={dir} initial={false}>
        <motion.div
          key={page}
          custom={dir}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1, transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] } }}
          exit={{ opacity: 0, transition: { duration: 0.7 } }}
          className="absolute inset-0"
        >
          <img
            src={SLIDES[idx].src}
            alt={SLIDES[idx].label}
            className="w-full h-full object-cover"
            draggable={false}
          />
          {/* Multi-layer gradient overlay */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, rgba(10,10,12,0.92) 0%, rgba(10,10,12,0.45) 40%, rgba(10,10,12,0.15) 70%, rgba(10,10,12,0.4) 100%)'
          }} />
          {/* Vignette edges */}
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(ellipse at center, transparent 50%, rgba(10,10,12,0.5) 100%)'
          }} />
        </motion.div>
      </AnimatePresence>

      {/* Bottom text content */}
      <div className="absolute bottom-0 left-0 right-0 px-6 pb-20 md:px-16 md:pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1, transition: { delay: 0.3, duration: 0.7, ease: 'easeOut' } }}
            exit={{ y: -12, opacity: 0, transition: { duration: 0.3 } }}
          >
            <p style={{
              color: 'var(--rose-light)', fontSize: 11, letterSpacing: '0.25em',
              textTransform: 'uppercase', marginBottom: 10, fontFamily: 'Inter, sans-serif', fontWeight: 400
            }}>
              {idx + 1} / {len}
            </p>
            <h2 className="font-display" style={{
              fontSize: 'clamp(2.2rem, 7vw, 5rem)', fontWeight: 300,
              color: 'var(--cream)', lineHeight: 1.1, marginBottom: 10,
              letterSpacing: '-0.01em'
            }}>
              {SLIDES[idx].label}
            </h2>
            <p style={{ color: 'var(--text2)', fontSize: 14, fontStyle: 'italic', fontFamily: 'Cormorant Garamond, serif', fontSize: 18, fontWeight: 300 }}>
              {SLIDES[idx].sub}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#proposal"
        className="absolute bottom-6 left-1/2 flex flex-col items-center gap-2 cursor-pointer"
        style={{ transform: 'translateX(-50%)' }}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div style={{ width: 1, height: 32, background: 'linear-gradient(to bottom, transparent, var(--rose-light))', opacity: 0.6 }} />
      </motion.a>

      {/* Dots */}
      <div className="absolute top-1/2 right-5 md:right-8 flex flex-col gap-2" style={{ transform: 'translateY(-50%)' }}>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setPage([i, i > idx ? 1 : -1])}
            style={{
              width: i === idx ? 2 : 2,
              height: i === idx ? 24 : 8,
              background: i === idx ? 'var(--rose-light)' : 'rgba(242,232,223,0.25)',
              borderRadius: 2,
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.4s ease',
              padding: 0
            }}
          />
        ))}
      </div>

      {/* Arrow buttons */}
      <button
        onClick={() => go(-1)}
        className="absolute left-4 top-1/2"
        style={{
          transform: 'translateY(-50%)',
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(255,255,255,0.07)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.12)',
          color: 'var(--cream)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18
        }}
      >‹</button>
      <button
        onClick={() => go(1)}
        className="absolute right-12 md:right-20 top-1/2"
        style={{
          transform: 'translateY(-50%)',
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(255,255,255,0.07)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.12)',
          color: 'var(--cream)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18
        }}
      >›</button>
    </div>
  )
}
