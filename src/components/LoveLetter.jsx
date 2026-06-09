import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

// ── EDITA TU CARTA AQUÍ ───────────────────────────────────────
const LETTER = `Mi amor,

Hay momentos en la vida que simplemente no tienen explicación lógica — solo se sienten, se viven, se atesoran.

Desde el día que apareciste, algo en mí cambió sin pedirlo. Como si el mundo, de una vez por todas, hubiera decidido tener sentido.

Eres la persona que me hace querer ser mejor cada día. Me recuerdas que los detalles pequeños importan — tu risa, tu forma de mirarme cuando crees que no me doy cuenta, la manera en que haces que todo sea más fácil.

Gracias por cada momento compartido. Por los días perfectos que construimos juntos y por los difíciles que enfrentamos sin soltarnos la mano.

Hoy quiero recordarte algo muy especial: <strong>ya llevamos 3 meses siendo novios oficialmente</strong>, y <strong>casi 10 meses desde que nuestras almas se cruzaron por primera vez</strong>. Cada día contigo es un regalo que atesoro en lo más profundo de mi corazón.

Y hablando de atesorar... quiero que sepas que <strong>guardo conmigo el anillo de promesa que te doy</strong>. No es solo un objeto, es el símbolo de un amor eterno, de mi compromiso de cuidarte, respetarte y amarte todos los días de mi vida.

<strong>Pronto, muy pronto amor, vamos a casarnos.</strong> Y ese día será el más feliz de mi existencia.

Hoy, como cada día, te elijo.
Ayer, mañana, y todos los días que vengan.`

const FIRMA = `Tuyo para siempre ♡`
// ─────────────────────────────────────────────────────────────

// Función para renderizar texto con etiquetas <strong>
const renderText = (text) => {
  const parts = text.split(/(<strong>.*?<\/strong>)/g)
  return parts.map((part, index) => {
    if (part.startsWith('<strong>') && part.endsWith('</strong>')) {
      const content = part.slice(8, -9)
      return <strong key={index} style={{ fontWeight: 700, color: 'var(--cream)' }}>{content}</strong>
    }
    return part
  })
}

export function LoveLetter() {
  const [open, setOpen] = useState(false)
  const [flipping, setFlipping] = useState(false)

  const handleOpen = () => {
    if (open || flipping) return
    setFlipping(true)
    setTimeout(() => { setOpen(true); setFlipping(false) }, 500)
    confetti({
      particleCount: 120,
      spread: 120,
      origin: { y: 0.5 },
      colors: ['#D32F2F', '#2E7D32', '#f2e8df', '#E53935', '#388E3C', '#FFD700']
    })
  }

  const handleClose = () => {
    setOpen(false)
  }

  return (
    <section id="letter" className="py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase mb-3" style={{color:'var(--red)', fontSize: 10, letterSpacing: '0.2em'}}>solo para ti</p>
          <h2 className="font-display font-light text-3xl sm:text-4xl" style={{color:'var(--cream)', fontWeight: 300}}>
            Una <span className="red-text">carta</span> de amor
          </h2>
          <div className="divider mt-6"><span style={{color:'var(--red)', fontSize:10}}>✦</span></div>
        </div>

        <AnimatePresence mode="wait">
          {!open ? (
            <motion.div key="envelope"
              initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} exit={{opacity:0, scale:0.92}}
              transition={{duration:0.4}}
            >
              <div
                onClick={handleOpen}
                className="relative cursor-pointer group mx-auto max-w-sm"
                style={{
                  filter: flipping ? 'none' : undefined,
                  animation: flipping ? 'flip-open 0.5s ease-in forwards' : 'none'
                }}
              >
                <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{background:'linear-gradient(135deg, rgba(211,47,47,0.3), transparent 60%)'}}/>

                <div className="glass p-10 flex flex-col items-center gap-5 relative overflow-hidden">
                  <svg viewBox="0 0 120 80" className="w-32" style={{filter:'drop-shadow(0 4px 20px rgba(211,47,47,0.25))'}}>
                    <rect x="2" y="2" width="116" height="76" rx="6" fill="rgba(211,47,47,0.06)" stroke="rgba(211,47,47,0.35)" strokeWidth="1.5"/>
                    <path d="M2 2 L60 46 L118 2" fill="rgba(211,47,47,0.1)" stroke="rgba(211,47,47,0.3)" strokeWidth="1.5"/>
                    <path d="M2 78 L44 42" stroke="rgba(211,47,47,0.2)" strokeWidth="1"/>
                    <path d="M118 78 L76 42" stroke="rgba(211,47,47,0.2)" strokeWidth="1"/>
                    <circle cx="60" cy="54" r="13" fill="rgba(211,47,47,0.15)" stroke="var(--red)" strokeWidth="1.8"/>
                    <text x="60" y="59" textAnchor="middle" fontSize="14" fill="var(--red)" fontFamily="'Nunito', sans-serif">❤️</text>
                  </svg>

                  <div className="text-center">
                    <p className="font-display font-light italic text-lg" style={{color:'var(--red-light)', fontFamily: "'Nunito', sans-serif"}}>Una carta para ti</p>
                    <p className="text-xs mt-3 tracking-wider uppercase" style={{color:'var(--green)', fontSize: 10, letterSpacing: '0.15em', fontWeight: 500, fontFamily: "'Nunito', sans-serif"}}>
                      ✦ toca para abrir ✦
                    </p>
                  </div>

                  <motion.div 
                    animate={{scale:[1,1.2,1]}} 
                    transition={{duration:1.5, repeat:Infinity}}
                    className="text-xl" 
                    style={{color:'var(--green)'}}
                  >
                    ✉
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="letter"
              initial={{opacity:0, y:30, rotateX:-10}}
              animate={{opacity:1, y:0, rotateX:0}}
              exit={{opacity:0, y:30, rotateX:-10}}
              transition={{duration:0.7, ease:'easeOut'}}
              className="glass p-8 sm:p-12 relative overflow-hidden"
            >
              {/* paper texture lines */}
              {Array.from({length:16}).map((_,i) => (
                <div key={i} className="absolute left-12 right-8 no-pointer"
                  style={{top: 80 + i*42, height:1, background:'rgba(211,47,47,0.05)'}}/>
              ))}

              {/* ambient rojo */}
              <div className="absolute top-0 right-0 w-56 h-56 no-pointer"
                style={{background:'radial-gradient(circle, rgba(211,47,47,0.08), transparent 70%)'}}/>

              {/* ambient verde */}
              <div className="absolute bottom-0 left-0 w-56 h-56 no-pointer"
                style={{background:'radial-gradient(circle, rgba(46,125,50,0.06), transparent 70%)'}}/>

              {/* ambient dorado */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 no-pointer"
                style={{background:'radial-gradient(circle, rgba(255,215,0,0.04), transparent 70%)'}}/>

              {/* top ornament */}
              <div className="flex justify-center items-center gap-3 mb-8">
                <div className="divider flex-1" />
                <span style={{color:'var(--red)', fontSize:18}}>❤️</span>
                <span style={{color:'#FFD700', fontSize:16}}>💍</span>
                <span style={{color:'var(--green)', fontSize:14}}>✦</span>
                <span style={{color:'var(--red)', fontSize:18}}>❤️</span>
                <div className="divider flex-1" />
              </div>

              {/* letter text */}
              <div className="relative z-10 max-h-[500px] overflow-y-auto pr-2 custom-scroll">
                {LETTER.split('\n').map((line, i) => (
                  <motion.p key={i}
                    initial={{opacity:0, x:-12}} animate={{opacity:1, x:0}}
                    transition={{delay: 0.05 + i * 0.03, duration:0.4}}
                    className="text-base sm:text-lg leading-relaxed mb-3"
                    style={{
                      color: 'var(--cream)',
                      fontWeight: 400,
                      fontFamily: "'Nunito', sans-serif",
                      lineHeight: 1.6
                    }}
                  >
                    {renderText(line)}
                  </motion.p>
                ))}
                
                {/* Animación de anillo */}
                <motion.div 
                  initial={{scale:0, opacity:0}}
                  animate={{scale:1, opacity:1}}
                  transition={{delay: 1, duration: 0.5}}
                  className="flex justify-center mt-6"
                >
                  <span style={{color:'#FFD700', fontSize:32}}>💍</span>
                </motion.div>
                
                <motion.p
                  initial={{opacity:0}} animate={{opacity:1}} 
                  transition={{delay: 0.05 + LETTER.split('\n').length * 0.03 + 0.5}}
                  className="text-center" 
                  style={{
                    fontStyle:'italic', 
                    fontSize:18, 
                    marginTop:16,
                    color: 'var(--red-light)',
                    fontFamily: "'Nunito', sans-serif",
                    fontWeight: 500
                  }}
                >
                  {FIRMA}
                </motion.p>
              </div>

              {/* Botón cerrar carta */}
              <div className="text-center mt-6 pt-4">
                <button
                  onClick={handleClose}
                  className="text-xs tracking-wider uppercase transition-all duration-300 mx-auto block px-6 py-2 rounded-full"
                  style={{
                    color: 'var(--red)',
                    fontSize: 10,
                    letterSpacing: '0.15em',
                    fontFamily: "'Nunito', sans-serif",
                    fontWeight: 500,
                    background: 'rgba(211,47,47,0.1)',
                    border: '1px solid rgba(211,47,47,0.3)',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={e => {
                    e.target.style.background = 'rgba(211,47,47,0.2)'
                    e.target.style.borderColor = 'var(--red)'
                  }}
                  onMouseLeave={e => {
                    e.target.style.background = 'rgba(211,47,47,0.1)'
                    e.target.style.borderColor = 'rgba(211,47,47,0.3)'
                  }}
                >
                  ✦ cerrar carta ✦
                </button>
                <p style={{color:'var(--text3)', fontSize: 9, letterSpacing: '0.15em', marginTop: 12, fontFamily: "'Nunito', sans-serif"}}>
                  guardada en mi corazón para siempre
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .custom-scroll::-webkit-scrollbar {
          width: 3px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.05);
          border-radius: 4px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: var(--red);
          border-radius: 4px;
        }
      `}</style>
    </section>
  )
}