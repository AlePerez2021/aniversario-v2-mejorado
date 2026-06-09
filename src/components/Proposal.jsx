import { useChangeElements } from '../hooks/useChangeElements'
import { motion, AnimatePresence } from 'framer-motion'

export function Proposal() {
  const { handleButtonNo, handleButtonYes, textP, image, answered } = useChangeElements()

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24">
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 55% at 50% 45%, rgba(200,146,122,0.06) 0%, transparent 70%)'
      }} />

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center gap-10 text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <p style={{
            color: 'var(--rose)', fontSize: 10, letterSpacing: '0.3em',
            textTransform: 'uppercase', marginBottom: 16, fontWeight: 400
          }}>
            una pregunta importante
          </p>
          <h1 className="font-display" style={{
            fontSize: 'clamp(2.4rem, 8vw, 4rem)', fontWeight: 300,
            color: 'var(--cream)', lineHeight: 1.15, letterSpacing: '-0.01em'
          }}>
            ¿Quieres ser<br />
            <span className="rose-text" style={{ fontStyle: 'italic', fontWeight: 500 }}>
              mía para siempre?
            </span>
          </h1>
        </motion.div>

        {/* Image / GIF */}
        <motion.div
          key={image}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{ position: 'relative' }}
        >
          {/* Glowing ring */}
          <div style={{
            position: 'absolute', inset: -6, borderRadius: 20,
            background: 'var(--rose-glow)', filter: 'blur(14px)', opacity: 0.5
          }} />
          <img
            src={image} alt="respuesta"
            style={{
              position: 'relative', width: 240, height: 240,
              objectFit: 'cover', borderRadius: 18,
              border: '1px solid var(--border2)'
            }}
          />
        </motion.div>

        {/* Subtext */}
        <AnimatePresence mode="wait">
          <motion.p
            key={textP}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="font-display"
            style={{ color: 'var(--rose-light)', fontSize: 20, fontStyle: 'italic', fontWeight: 300 }}
          >
            {textP}
          </motion.p>
        </AnimatePresence>

        {/* Buttons */}
        {!answered && (
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="flex gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 6px 30px rgba(200,146,122,0.35)' }}
              whileTap={{ scale: 0.96 }}
              onClick={handleButtonYes}
              style={{
                padding: '12px 28px', borderRadius: 12, border: 'none',
                background: 'var(--green-light)',
                color: 'white', fontFamily: 'Inter, sans-serif',
                fontSize: 14, fontWeight: 500, cursor: 'pointer',
                letterSpacing: '0.04em'
              }}
            >
              Sí ♡
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleButtonNo}
              style={{
                padding: '12px 28px', borderRadius: 12,
                background: 'var(--red-light)', border: '1px solid var(--border2)',
                color: 'white', fontFamily: 'Inter, sans-serif',
                fontSize: 14, fontWeight: 400, cursor: 'pointer',
                letterSpacing: '0.04em', backdropFilter: 'blur(12px)'
              }}
            >
              No
            </motion.button>
          </motion.div>
        )}

        {/* Scroll hint */}
        {answered && (
          <motion.a
            href="#counters"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer' }}
          >
            <span style={{ color: 'var(--text3)', fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase' }}>
              nuestra historia
            </span>
            <motion.span
              animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity }}
              style={{ color: 'var(--rose)' }}
            >↓</motion.span>
          </motion.a>
        )}
      </div>
    </section>
  )
}
