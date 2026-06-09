import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ── CONFIGURACIÓN DEL REPRODUCTOR ──────────────────────────────
const SONG_URL = '/src/components/Morat - A Dónde Vamos (Video Oficial).mp3'  // Pon tu canción en la carpeta public/
const COVER_IMAGE = '/image.png'  // Pon tu portada en la carpeta public/
const SONG_TITLE = 'Nuestra canción'
const SONG_ARTIST = 'para siempre'
// ──────────────────────────────────────────────────────────────

function MusicBars({ playing }) {
  if (!playing) return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M6 4L14 8L6 12V4Z" fill="currentColor"/>
    </svg>
  )
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 16 }}>
      {[1,2,3,4].map(i => (
        <div
          key={i}
          className={`bar${i}`}
          style={{
            width: 3, height: 14, background: 'var(--red-light)',
            borderRadius: 2, transformOrigin: 'bottom'
          }}
        />
      ))}
    </div>
  )
}

export function MusicPlayer() {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const audioRef = useRef(null)

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    const onTime  = () => setProgress(a.currentTime)
    const onMeta  = () => setDuration(a.duration || 0)
    const onEnded = () => setPlaying(false)
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('loadedmetadata', onMeta)
    a.addEventListener('ended', onEnded)
    a.volume = volume
    return () => {
      a.removeEventListener('timeupdate', onTime)
      a.removeEventListener('loadedmetadata', onMeta)
      a.removeEventListener('ended', onEnded)
    }
  }, [])

  const toggle = () => {
    const a = audioRef.current
    if (!a) return
    if (playing) { a.pause(); setPlaying(false) }
    else { a.play().then(() => setPlaying(true)).catch(() => {}) }
  }

  const seek = (e) => {
    const a = audioRef.current
    if (!a || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    a.currentTime = pct * duration
    setProgress(pct * duration)
  }

  const fmt = (s) => {
    if (!s || isNaN(s)) return '0:00'
    const m = Math.floor(s / 60), sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  const pct = duration > 0 ? (progress / duration) * 100 : 0

  return (
    <>
      <audio ref={audioRef} src={SONG_URL} preload="metadata" loop />

      {/* Floating button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 1000,
          width: 48, height: 48, borderRadius: '50%',
          background: playing
            ? 'linear-gradient(135deg, var(--red), var(--red-light))'
            : 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(16px)',
          border: '1px solid var(--border2)',
          boxShadow: playing ? '0 4px 24px var(--red-glow)' : '0 2px 16px rgba(0,0,0,0.4)',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: playing ? '#fff' : 'var(--red-light)',
          transition: 'background 0.4s, box-shadow 0.4s'
        }}
      >
        {playing ? (
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 1.5, height: 14 }}>
            {[1,2,3,4].map(i => (
              <div key={i} className={`bar${i}`} style={{ width: 2.5, height: 12, background: '#fff', borderRadius: 2, transformOrigin: 'bottom' }} />
            ))}
          </div>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>
          </svg>
        )}
      </motion.button>

      {/* Expanded player */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{
              position: 'fixed', bottom: 84, right: 24, zIndex: 999,
              width: 300, borderRadius: 20,
              background: 'rgba(15,15,18,0.95)',
              backdropFilter: 'blur(30px)',
              border: '1px solid var(--border2)',
              boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
              padding: 20
            }}
          >
            {/* Album art con imagen personalizada */}
            <div style={{
              width: '100%', aspectRatio: '1', borderRadius: 16,
              background: `linear-gradient(135deg, var(--red-dim), rgba(211,47,47,0.05))`,
              border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: 16, position: 'relative', overflow: 'hidden'
            }}>
              {/* Imagen de portada */}
              <img 
                src={COVER_IMAGE}
                alt="Portada"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  position: 'absolute',
                  top: 0,
                  left: 0
                }}
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
              
              {/* Spinning disc effect when playing (solo si no hay imagen) */}
              <motion.div
                animate={playing ? { rotate: 360 } : {}}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                style={{
                  width: 70, height: 70, borderRadius: '50%',
                  border: '2px solid var(--red-dim)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(15,15,18,0.7)',
                  backdropFilter: 'blur(4px)',
                  zIndex: 1
                }}
              >
                <div style={{
                  width: 12, height: 12, borderRadius: '50%',
                  background: 'var(--red-dim)', border: '2px solid var(--red)'
                }} />
              </motion.div>

              {/* Corazón decorativo */}
              <span style={{
                position: 'absolute', bottom: 12, right: 14,
                color: 'var(--red)', fontSize: 18, opacity: 0.6,
                zIndex: 1
              }}>❤️</span>
            </div>

            {/* Song info */}
            <div style={{ marginBottom: 14, textAlign: 'center' }}>
              <p style={{ color: 'var(--cream)', fontFamily: 'Playfair Display, serif', fontSize: 17, fontWeight: 500, marginBottom: 4 }}>
                {SONG_TITLE}
              </p>
              <p style={{ color: 'var(--text3)', fontSize: 11, letterSpacing: '0.1em' }}>
                {SONG_ARTIST}
              </p>
            </div>

            {/* Progress bar */}
            <div
              onClick={seek}
              style={{
                height: 3, borderRadius: 2, background: 'var(--surface2)',
                cursor: 'pointer', marginBottom: 8, position: 'relative'
              }}
            >
              <div style={{
                height: '100%', borderRadius: 2,
                background: 'linear-gradient(90deg, var(--red), var(--red-light))',
                width: `${pct}%`, transition: 'width 0.3s linear'
              }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ color: 'var(--text3)', fontSize: 10 }}>{fmt(progress)}</span>
              <span style={{ color: 'var(--text3)', fontSize: 10 }}>{fmt(duration)}</span>
            </div>

            {/* Controls */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
              {/* Rewind */}
              <button onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 10) }}
                style={{ background: 'none', border: 'none', color: 'var(--text2)', cursor: 'pointer', fontSize: 18, transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}>
                ⟨⟨
              </button>
              {/* Play/Pause */}
              <motion.button
                whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
                onClick={toggle}
                style={{
                  width: 50, height: 50, borderRadius: '50%',
                  background: playing
                    ? 'linear-gradient(135deg, var(--red), var(--red-light))'
                    : 'var(--surface2)',
                  border: '1px solid var(--border2)',
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: playing ? '#fff' : 'var(--cream)',
                  fontSize: 20,
                  boxShadow: playing ? '0 4px 20px var(--red-glow)' : 'none'
                }}
              >
                {playing ? '⏸' : '▶'}
              </motion.button>
              {/* Forward */}
              <button onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.min(duration, audioRef.current.currentTime + 10) }}
                style={{ background: 'none', border: 'none', color: 'var(--text2)', cursor: 'pointer', fontSize: 18, transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}>
                ⟩⟩
              </button>
            </div>

            {/* Volume */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16 }}>
              <span style={{ color: 'var(--text3)', fontSize: 12 }}>🔈</span>
              <input
                type="range" min={0} max={1} step={0.01} value={volume}
                onChange={e => {
                  const v = parseFloat(e.target.value)
                  setVolume(v)
                  if (audioRef.current) audioRef.current.volume = v
                }}
                style={{
                  flex: 1, accentColor: 'var(--red)', height: 2,
                  background: 'var(--surface2)', borderRadius: 2, cursor: 'pointer'
                }}
              />
              <span style={{ color: 'var(--text3)', fontSize: 12 }}>🔊</span>
            </div>

            {/* Close button */}
            <button
              onClick={() => setOpen(false)}
              style={{
                position: 'absolute', top: 12, right: 12,
                background: 'none', border: 'none', color: 'var(--text3)',
                cursor: 'pointer', fontSize: 18, lineHeight: 1,
                transition: 'color 0.2s', width: 24, height: 24,
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--red)'; e.currentTarget.style.background = 'var(--red-dim)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text3)'; e.currentTarget.style.background = 'transparent' }}
            >×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}