import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Iconos SVG
const Icons = {
  home: () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 12L12 3L21 12L19 12M5 12V19H9V14H15V19H19V12" strokeLinecap="round"/>
      <path d="M12 8V12" strokeLinecap="round"/>
    </svg>
  ),
  moments: () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15L16 10L5 21" strokeLinecap="round"/>
    </svg>
  ),
  counter: () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15 15" strokeLinecap="round"/>
    </svg>
  ),
  letter: () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7L12 14L2 7" strokeLinecap="round"/>
    </svg>
  ),
  gallery: () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="2" />
      <path d="M7 2L5 8H19L17 2" strokeLinecap="round"/>
    </svg>
  ),
  qr: () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <path d="M14 14H21M14 21H21M17 14V17" strokeLinecap="round"/>
    </svg>
  ),
  heart: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  )
}

const LINKS = [
  { href: '#proposal', label: 'Inicio', icon: Icons.home },
  { href: '#carousel', label: 'Momentos', icon: Icons.moments },
  { href: '#counters', label: 'Contadores', icon: Icons.counter },
  { href: '#letter', label: 'Carta', icon: Icons.letter },
  { href: '#gallery', label: 'Galería', icon: Icons.gallery },
  { href: '#qr', label: 'QR', icon: Icons.qr },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-xl border-b border-[#E8ECEF] shadow-sm' 
          : 'bg-white border-b border-[#E8ECEF]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        
        <motion.div 
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Icons.heart />
          </motion.div>
          <span className="font-display text-lg text-navy">J&M</span>
        </motion.div>

        <div className="absolute left-1/2 transform -translate-x-1/2">
          <h1 className="font-display text-lg md:text-xl font-normal whitespace-nowrap text-navy">
            Feliz Aniversario
          </h1>
          <p className="text-[10px] text-center text-steel font-light">
            para mi Meyli
          </p>
        </div>

        <ul className="hidden md:flex items-center gap-8">
          {LINKS.map((link, idx) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <a
                href={link.href}
                className="flex items-center gap-2 text-sm font-light text-slate transition-all duration-300 hover:text-gold group"
              >
                <span className="text-steel group-hover:text-gold transition-colors">
                  <link.icon />
                </span>
                {link.label}
              </a>
            </motion.li>
          ))}
        </ul>

        <button
          className="md:hidden w-8 h-8 flex flex-col justify-center gap-1.5"
          onClick={() => setOpen(!open)}
        >
          <motion.span 
            className="h-0.5 w-6 bg-navy rounded-full"
            animate={open ? { rotate: 45, y: 4 } : {}}
          />
          <motion.span 
            className="h-0.5 w-6 bg-navy rounded-full"
            animate={open ? { opacity: 0 } : {}}
          />
          <motion.span 
            className="h-0.5 w-6 bg-navy rounded-full"
            animate={open ? { rotate: -45, y: -4 } : {}}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-white border-t border-[#E8ECEF]"
          >
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex items-center gap-3 px-6 py-4 text-sm font-light text-slate hover:text-gold hover:bg-[#F8F9FA] transition-all"
                onClick={() => setOpen(false)}
              >
                <link.icon />
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}