import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import QRCode from 'qrcode'

const PAGE_URL = typeof window !== 'undefined' ? window.location.href : 'https://tu-pagina.vercel.app'

export function HeartQR() {
  const canvasRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [shareSuccess, setShareSuccess] = useState(false)

  useEffect(() => { build() }, [])

  async function build() {
    try {
      const qrUrl = await QRCode.toDataURL(PAGE_URL, {
        width: 500,
        margin: 2,
        errorCorrectionLevel: 'H',
        color: { dark: '#C62828', light: '#000000' } // Rojo sobre fondo negro
      })
      const c = canvasRef.current
      if (!c) return
      const size = 300
      c.width = size
      c.height = size
      const ctx = c.getContext('2d')

      // Fondo negro
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, size, size)

      // Dibujar QR
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, 0, 0, size, size)
        setReady(true)
      }
      img.src = qrUrl
    } catch (e) { console.error(e) }
  }

  const download = () => {
    const c = canvasRef.current
    if (!c) return
    const a = document.createElement('a')
    a.download = 'qr-rojo.png'
    a.href = c.toDataURL('image/png')
    a.click()
  }

  const shareToWhatsApp = () => {
    const text = encodeURIComponent(`❤️ ¡Mira este regalo especial para ti! ❤️\n\nEscanea este código QR o abre el enlace:\n${PAGE_URL}\n\nCon mucho amor 💕`)
    window.open(`https://wa.me/?text=${text}`, '_blank')
    setShareSuccess(true)
    setTimeout(() => setShareSuccess(false), 3000)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(PAGE_URL)
    setShareSuccess(true)
    setTimeout(() => setShareSuccess(false), 2000)
  }

  return (
    <section id="qr" className="py-24 px-4">
      <div className="max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-wider mb-3 text-slate">comparte esta página</p>
          <h2 className="font-display text-3xl sm:text-4xl text-navy">
            <span className="text-red-600">QR</span> de amor
          </h2>
          <div className="divider mt-6 max-w-md mx-auto">
            <span className="text-red-400 text-sm">✦</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="glass p-8 sm:p-12 flex flex-col items-center gap-6 text-center"
        >
          <p className="text-sm text-slate">
            Escanea el código QR o comparte el enlace
          </p>

          {/* QR Code */}
          <div className="relative">
            <canvas
              ref={canvasRef}
              style={{
                display: 'block',
                width: '240px',
                height: '240px',
                borderRadius: '16px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
              }}
            />
            
            {!ready && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-6 h-6 rounded-full border-2 border-red-500 border-t-transparent"
                />
              </div>
            )}
          </div>

          {/* Botones - Nueva estructura */}
          <div className="flex flex-col gap-3 w-full mt-2">
            {/* Fila 1: Descargar + WhatsApp */}
            <div className="flex flex-col sm:flex-row gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={download}
                disabled={!ready}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  ready
                    ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-md'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="M7 10l5 5 5-5" />
                  <path d="M12 15V3" />
                </svg>
                Descargar QR
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={shareToWhatsApp}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-green-600 to-green-500 text-white shadow-md"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.032 2.001c-5.52 0-10 4.48-10 10 0 1.78.47 3.52 1.35 5.02L2.25 21.96l5.03-1.3c1.46.85 3.1 1.3 4.75 1.3 5.52 0 10-4.48 10-10s-4.48-10-10-10zm0 18c-1.46 0-2.9-.39-4.15-1.12l-.3-.18-2.98.77.79-2.9-.2-.32c-.78-1.28-1.2-2.76-1.2-4.27 0-4.6 3.74-8.34 8.34-8.34s8.34 3.74 8.34 8.34-3.74 8.34-8.34 8.34z"/>
                  <path d="M16.8 13.9c-.2-.1-1.2-.6-1.38-.66-.18-.06-.32-.1-.46.1-.14.2-.54.66-.66.8-.12.14-.24.16-.44.06-.2-.1-.84-.31-1.6-.99-.6-.54-1-1.2-1.12-1.4-.12-.2-.02-.3.1-.4.1-.1.24-.26.36-.4.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.4-.06-.1-.46-1.1-.62-1.5-.16-.4-.34-.34-.46-.34h-.4c-.14 0-.36.06-.56.28-.2.22-.78.76-.78 1.86s.8 2.16.92 2.3c.12.14 1.58 2.42 3.84 3.4.54.23.96.36 1.28.46.54.17 1.02.14 1.4.08.44-.06 1.34-.54 1.52-1.06.18-.52.18-.96.12-1.06-.06-.1-.22-.16-.44-.26z"/>
                </svg>
                WhatsApp
              </motion.button>
            </div>

            {/* Fila 2: Copiar enlace */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={copyToClipboard}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition-all"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copiar enlace
            </motion.button>
          </div>

          {/* Mensaje de éxito */}
          <AnimatePresence>
            {shareSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-green-600 text-xs font-medium"
              >
                ✓ Enlace copiado al portapapeles
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-xs text-slate/60 pt-2">
            Comparte este QR o enlace con quien más quieras
          </p>
        </motion.div>
      </div>
    </section>
  )
}