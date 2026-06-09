import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ── AGREGA TUS FOTOS AQUÍ ─────────────────────────────────
export const GALLERY_PHOTOS = [
  { id:1, src:'/nosotros.jpg', caption:'El principio de todo' },
  { id:2, src:'/ma1.jpg', caption:'Juntos siempre' },
  { id:3, src:'/ma2.jpg', caption:'Mi lugar favorito' },
  { id:6, src:'/yo2.jpg', caption:'Por siempre' },
  { id:7, src:'/yo1.jpg', caption:'Nuestro universo' },
]
// ─────────────────────────────────────────────────────────

export function Gallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="gallery" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{color:'var(--rose)', fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase'}}>nuestra historia en imágenes</p>
          <h2 className="font-display font-light text-3xl sm:text-4xl" style={{color:'var(--cream)'}}>
            <span className="rose-text">Galería</span> de momentos
          </h2>
          <div className="divider mt-6"><span style={{color:'var(--rose)', fontSize:10, opacity: 0.5}}>✦</span></div>
        </div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 gap-3 space-y-3">
          {GALLERY_PHOTOS.map((photo, i) => (
            <motion.div key={photo.id}
              className="break-inside-avoid mb-3 relative group cursor-pointer overflow-hidden rounded-xl"
              style={{border:'1px solid var(--border)'}}
              initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}}
              transition={{delay: i*0.07, duration:0.5}} viewport={{once:true, margin:'-40px'}}
              whileHover={{scale:1.015}} onClick={() => setSelected(photo)}
            >
              <img src={photo.src} alt={photo.caption}
                className="w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-90"
                style={{aspectRatio: i % 3 === 1 ? '3/4' : '4/5'}}
                loading="lazy"/>
              {/* hover overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-3"
                style={{background:'linear-gradient(to top, rgba(12,12,15,0.75) 30%, transparent)'}}>
                <p className="font-display font-light italic text-sm" style={{color:'var(--cream)'}}>
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            style={{background:'rgba(12,12,15,0.96)', backdropFilter:'blur(24px)'}}
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-w-xl w-full"
              initial={{scale:0.88, opacity:0}} animate={{scale:1, opacity:1}} exit={{scale:0.88, opacity:0}}
              transition={{type:'spring', stiffness:280, damping:22}}
              onClick={e => e.stopPropagation()}
            >
              <img src={selected.src} alt={selected.caption}
                className="w-full rounded-2xl"
                style={{maxHeight:'75vh', objectFit:'contain', border:'1px solid var(--border)'}}/>
              <div className="mt-4 text-center">
                <p className="font-display font-light italic text-lg" style={{color:'var(--cream)'}}>{selected.caption}</p>
              </div>
              <button onClick={() => setSelected(null)}
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm transition-transform hover:scale-110"
                style={{background:'var(--ink-soft)', border:'1px solid var(--border-mid)', color:'var(--gold-light)'}}>
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
