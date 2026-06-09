import { motion } from 'framer-motion'

// Muñequitos estilo cute/chibi como el original del proyecto
export function CoupleIllustration({ variant = 'happy' }) {
  const floatY = {
    animate: {
      y: [0, -10, 0],
      transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
    },
  }

  const heartBeat = {
    animate: {
      scale: [1, 1.3, 1, 1.3, 1],
      transition: { duration: 1.5, repeat: Infinity },
    },
  }

  return (
    <div className="flex items-end justify-center gap-0 select-none" style={{ height: 220 }}>
      {/* Girl character */}
      <motion.div
        className="relative"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      >
        <svg width="90" height="180" viewBox="0 0 90 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Hair */}
          <ellipse cx="45" cy="42" rx="28" ry="30" fill="#4A2060" />
          <ellipse cx="24" cy="68" rx="10" ry="22" fill="#4A2060" />
          <ellipse cx="66" cy="68" rx="10" ry="22" fill="#4A2060" />
          {/* Hair highlights */}
          <path d="M30 30 Q45 18 60 30" stroke="#7B3FA0" strokeWidth="3" strokeLinecap="round" fill="none"/>
          {/* Head */}
          <ellipse cx="45" cy="52" rx="24" ry="26" fill="#FDDBB4" />
          {/* Blush */}
          <ellipse cx="32" cy="60" rx="6" ry="4" fill="#FF9BB5" opacity="0.6" />
          <ellipse cx="58" cy="60" rx="6" ry="4" fill="#FF9BB5" opacity="0.6" />
          {/* Eyes */}
          <ellipse cx="36" cy="52" rx="4" ry="5" fill="#2D1B4E" />
          <ellipse cx="54" cy="52" rx="4" ry="5" fill="#2D1B4E" />
          <circle cx="37.5" cy="50.5" r="1.5" fill="white" />
          <circle cx="55.5" cy="50.5" r="1.5" fill="white" />
          {/* Eyelashes */}
          <path d="M32 47 L30 44" stroke="#2D1B4E" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M36 46 L35 43" stroke="#2D1B4E" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M54 46 L53 43" stroke="#2D1B4E" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M58 47 L60 44" stroke="#2D1B4E" strokeWidth="1.5" strokeLinecap="round" />
          {/* Smile */}
          <path d="M38 64 Q45 71 52 64" stroke="#D4567A" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Dress - body */}
          <path d="M21 80 Q45 74 69 80 L75 140 Q45 148 15 140 Z" fill="#FF4D8D" />
          {/* Dress collar */}
          <path d="M35 80 L45 90 L55 80" fill="#FFD6E7" />
          {/* Dress skirt flare */}
          <path d="M15 130 Q10 148 8 160 Q45 168 82 160 Q80 148 75 130" fill="#E63577" />
          {/* Arms */}
          <path d="M21 90 Q8 100 10 115" stroke="#FDDBB4" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M69 90 Q82 100 80 115" stroke="#FDDBB4" strokeWidth="10" strokeLinecap="round" fill="none" />
          {/* Hands */}
          <circle cx="11" cy="117" r="7" fill="#FDDBB4" />
          <circle cx="79" cy="117" r="7" fill="#FDDBB4" />
          {/* Legs */}
          <rect x="29" y="158" width="12" height="22" rx="6" fill="#FDDBB4" />
          <rect x="49" y="158" width="12" height="22" rx="6" fill="#FDDBB4" />
          {/* Shoes */}
          <ellipse cx="35" cy="181" rx="10" ry="5" fill="#C084FC" />
          <ellipse cx="55" cy="181" rx="10" ry="5" fill="#C084FC" />
          {/* Hair bow */}
          <path d="M36 26 Q40 18 44 26 Q40 22 36 26Z" fill="#FF4D8D" />
          <path d="M54 26 Q50 18 46 26 Q50 22 54 26Z" fill="#FF4D8D" />
          <circle cx="45" cy="26" r="4" fill="#FF4D8D" />
        </svg>
      </motion.div>

      {/* Floating hearts between them */}
      <div className="flex flex-col items-center justify-center mx-1 mb-16 gap-1">
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
            style={{ fontSize: 14 + i * 4 }}
          >
            💗
          </motion.div>
        ))}
      </div>

      {/* Boy character */}
      <motion.div
        className="relative"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="90" height="190" viewBox="0 0 90 190" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Hair */}
          <ellipse cx="45" cy="40" rx="27" ry="22" fill="#3D2010" />
          <path d="M20 44 Q18 30 30 24 Q45 18 60 24 Q72 30 70 44" fill="#3D2010" />
          {/* Hair detail */}
          <path d="M25 35 Q35 26 55 28 Q65 30 65 38" stroke="#5C3318" strokeWidth="2" fill="none" />
          {/* Head */}
          <ellipse cx="45" cy="54" rx="24" ry="26" fill="#FDDBB4" />
          {/* Blush subtle */}
          <ellipse cx="33" cy="62" rx="5" ry="3.5" fill="#FFB8A0" opacity="0.4" />
          <ellipse cx="57" cy="62" rx="5" ry="3.5" fill="#FFB8A0" opacity="0.4" />
          {/* Eyes */}
          <ellipse cx="37" cy="53" rx="4" ry="4.5" fill="#1A0D2E" />
          <ellipse cx="53" cy="53" rx="4" ry="4.5" fill="#1A0D2E" />
          <circle cx="38.5" cy="51.5" r="1.5" fill="white" />
          <circle cx="54.5" cy="51.5" r="1.5" fill="white" />
          {/* Eyebrows */}
          <path d="M33 47 Q37 44 41 46" stroke="#3D2010" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M49 46 Q53 44 57 47" stroke="#3D2010" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Smile */}
          <path d="M38 66 Q45 73 52 66" stroke="#C47050" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Shirt body */}
          <path d="M19 82 Q45 76 71 82 L73 148 Q45 154 17 148 Z" fill="#4A7EC7" />
          {/* Shirt collar/tie area */}
          <path d="M38 82 L45 92 L52 82" fill="white" opacity="0.8" />
          <path d="M44 92 L42 108 L45 112 L48 108 L46 92" fill="#FF4D8D" />
          {/* Arms */}
          <path d="M19 92 Q6 102 8 118" stroke="#FDDBB4" strokeWidth="11" strokeLinecap="round" fill="none" />
          <path d="M71 92 Q84 102 82 118" stroke="#FDDBB4" strokeWidth="11" strokeLinecap="round" fill="none" />
          {/* Hands */}
          <circle cx="9" cy="120" r="7.5" fill="#FDDBB4" />
          <circle cx="81" cy="120" r="7.5" fill="#FDDBB4" />
          {/* Pants */}
          <path d="M17 148 L17 178 Q45 182 73 178 L73 148 Q45 154 17 148Z" fill="#2D3A6B" />
          <line x1="45" y1="154" x2="45" y2="180" stroke="#243060" strokeWidth="2" />
          {/* Shoes */}
          <ellipse cx="30" cy="181" rx="14" ry="6" fill="#1A1A2E" />
          <ellipse cx="60" cy="181" rx="14" ry="6" fill="#1A1A2E" />
        </svg>
      </motion.div>
    </div>
  )
}

// Mini version for hero section
export function MiniCouple() {
  return (
    <motion.div
      className="flex items-end justify-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <CoupleIllustration />
    </motion.div>
  )
}
