import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Reemplaza estas URLs con tus fotos reales
// Puedes usar: import foto1 from '../assets/photos/foto1.jpg'
// O URLs directas de Google Drive, Cloudinary, etc.
const PHOTOS = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1516589091380-5d8e87df6999?w=600&q=80',
    caption: 'Nuestro primer recuerdo ✨',
    date: 'Para siempre',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&q=80',
    caption: 'Juntos en cada momento 💕',
    date: 'Siempre',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=600&q=80',
    caption: 'Amor eterno 🌹',
    date: 'Para siempre',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=600&q=80',
    caption: 'Contigo es todo 💫',
    date: 'Eternamente',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1561149877-84d268ba65b8?w=600&q=80',
    caption: 'Mi lugar favorito 🌙',
    date: 'Siempre juntos',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?w=600&q=80',
    caption: 'Tú eres mi todo 💖',
    date: 'Por siempre',
  },
]

function PhotoCard({ photo, index, onClick }) {
  return (
    <motion.div
      className="relative cursor-pointer group overflow-hidden rounded-2xl"
      style={{
        aspectRatio: index % 3 === 0 ? '4/5' : '3/4',
        background: 'var(--card-dark)',
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ scale: 1.02 }}
      onClick={() => onClick(photo)}
    >
      <img
        src={photo.src}
        alt={photo.caption}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      {/* Overlay on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4"
        style={{
          background: 'linear-gradient(to top, rgba(10,7,20,0.9) 40%, transparent)',
        }}
      >
        <p className="font-script text-lg" style={{ color: 'var(--blush)' }}>
          {photo.caption}
        </p>
        <p className="text-xs mt-1" style={{ color: 'rgba(240,230,255,0.5)' }}>
          {photo.date}
        </p>
      </div>

      {/* Heart corner decoration */}
      <div
        className="absolute top-3 right-3 text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        💗
      </div>
    </motion.div>
  )
}

function Lightbox({ photo, onClose }) {
  if (!photo) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(10,7,20,0.95)', backdropFilter: 'blur(20px)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative max-w-2xl w-full"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={e => e.stopPropagation()}
        >
          <img
            src={photo.src}
            alt={photo.caption}
            className="w-full rounded-2xl"
            style={{ maxHeight: '75vh', objectFit: 'contain' }}
          />
          <div className="mt-4 text-center">
            <p className="font-script text-2xl" style={{ color: 'var(--blush)' }}>
              {photo.caption}
            </p>
          </div>
          <button
            className="absolute -top-4 -right-4 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg transition-transform hover:scale-110"
            style={{ background: 'var(--rose-fire)' }}
            onClick={onClose}
          >
            ×
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export function PhotoGallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="w-full">
      {/* Masonry grid */}
      <div className="columns-2 sm:columns-2 md:columns-3 gap-4 space-y-4">
        {PHOTOS.map((photo, index) => (
          <div key={photo.id} className="break-inside-avoid mb-4">
            <PhotoCard
              photo={photo}
              index={index}
              onClick={setSelected}
            />
          </div>
        ))}
      </div>

      <Lightbox photo={selected} onClose={() => setSelected(null)} />
    </section>
  )
}

// Exporta también para que puedas editar las fotos fácilmente
export { PHOTOS }
