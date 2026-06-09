import { motion } from 'framer-motion'

export function Section({ id, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`relative z-10 w-full py-20 px-4 sm:px-6 ${className}`}>
      <div className="max-w-4xl mx-auto">
        {(title || subtitle) && (
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, margin: '-80px' }}
          >
            {subtitle && (
              <p
                className="text-xs tracking-[0.3em] uppercase mb-3 font-light"
                style={{ color: 'rgba(192,132,252,0.7)' }}
              >
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl shimmer-text">
                {title}
              </h2>
            )}
            {/* Decorative line */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <div
                className="h-px flex-1 max-w-16"
                style={{ background: 'linear-gradient(to right, transparent, rgba(255,77,141,0.5))' }}
              />
              <span style={{ color: '#FF4D8D' }}>✦</span>
              <span style={{ color: 'var(--violet-soft)' }}>💕</span>
              <span style={{ color: '#FF4D8D' }}>✦</span>
              <div
                className="h-px flex-1 max-w-16"
                style={{ background: 'linear-gradient(to left, transparent, rgba(255,77,141,0.5))' }}
              />
            </div>
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}
