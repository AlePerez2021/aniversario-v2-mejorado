import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export const DATE_MET      = '2025-08-12'
export const DATE_TOGETHER = '2026-03-10'

function useDiff(from) {
  const calc = () => {
    const ms = Date.now() - new Date(from).getTime()
    if (ms < 0) return { y: 0, mo: 0, d: 0, h: 0, m: 0, s: 0, days: 0 }
    const s = Math.floor(ms / 1000), m = Math.floor(s / 60), h = Math.floor(m / 60), D = Math.floor(h / 24)
    const y = Math.floor(D / 365), mo = Math.floor((D % 365) / 30), d = D % 30
    return { y, mo, d, h: h % 24, m: m % 60, s: s % 60, days: D }
  }
  const [t, setT] = useState(calc)
  useEffect(() => { const id = setInterval(() => setT(calc()), 1000); return () => clearInterval(id) }, [from])
  return t
}

function Digit({ val }) {
  return (
    <motion.span
      key={val}
      initial={{ y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="font-display tabular-nums"
      style={{ fontSize: 'clamp(2.4rem, 6vw, 3.8rem)', fontWeight: 300, color: 'var(--cream)', lineHeight: 1 }}
    >
      {String(val).padStart(2, '0')}
    </motion.span>
  )
}

function Block({ val, label }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <Digit val={val} />
      <span style={{ color: 'var(--text3)', fontSize: 9, letterSpacing: '0.15em', textTransform: 'lowercase', fontFamily: 'Inter', fontWeight: 300 }}>
        {label}
      </span>
    </div>
  )
}

function Colon() {
  return (
    <span className="blink font-display" style={{ color: 'var(--red)', fontSize: 28, fontWeight: 300, opacity: 0.6, alignSelf: 'flex-start', paddingTop: 4 }}>
      :
    </span>
  )
}

function CounterCard({ date, eyebrow, title, index }) {
  const t = useDiff(date)
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="glass"
      style={{ padding: 32, textAlign: 'center' }}
    >
      <p style={{ color: 'white', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 12, fontWeight: 400 }}>
        {eyebrow}
      </p>
      <p className="font-display" style={{ color: 'var(--text1)', fontSize: 18, fontWeight: 400, fontStyle: 'normal', marginBottom: 24, letterSpacing: '-0.02em' }}>
        {title}
      </p>

      {/* Days highlight - Rojo */}
      <div style={{
        display: 'inline-flex', alignItems: 'baseline', gap: 8,
        padding: '10px 24px', borderRadius: 100,
        background: 'var(--green-dim)', marginBottom: 28,
        border: '1px solid rgba(211,47,47,0.3)'
      }}>
        <span className="font-display" style={{ color: 'white', fontSize: 30, fontWeight: 500 }}>
          {t.days.toLocaleString()}
        </span>
        <span style={{ color: 'white', fontSize: 11, fontWeight: 400, textTransform: 'lowercase' }}>días juntos</span>
      </div>

      {/* Detailed countdown */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
        {t.y > 0 && <><Block val={t.y} label="años" /><Colon /></>}
        <Block val={t.mo} label="meses" /><Colon />
        <Block val={t.d} label="días" /><Colon />
        <Block val={t.h} label="horas" /><Colon />
        <Block val={t.m} label="min" /><Colon />
        <Block val={t.s} label="seg" />
      </div>
    </motion.div>
  )
}

export function Counters() {
  return (
    <section style={{ padding: '80px 16px', position: 'relative' }}>
      {/* Decoración de fondo sutil */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '-10%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--red-dim) 0%, transparent 70%)',
          opacity: 0.3
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          right: '-10%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--green-dim) 0%, transparent 70%)',
          opacity: 0.3
        }} />
      </div>

      <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          {/* Línea decorativa superior */}
          <div style={{ width: 40, height: 1, background: 'var(--red)', margin: '0 auto 20px', opacity: 0.5 }} />
          
          <p style={{ color: 'var(--red)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16, fontWeight: 400 }}>
            el tiempo que hemos vivido
          </p>
          
          <h2 className="font-display" style={{ 
            fontSize: 'clamp(2rem, 5vw, 3.2rem)', 
            fontWeight: 400, 
            color: 'var(--cream)',
            letterSpacing: '-0.02em',
            marginBottom: 16
          }}>
            cada <span className="red-text" style={{ fontStyle: 'italic', fontWeight: 500 }}>segundo</span> contigo
          </h2>
          
          {/* Línea decorativa inferior */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 20 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--red)', opacity: 0.6 }} />
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', opacity: 0.6 }} />
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--red)', opacity: 0.6 }} />
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          <CounterCard date={DATE_MET}      eyebrow="cuando nos conocimos" title="Desde que nuestros caminos se cruzaron" index={0} />
          <CounterCard date={DATE_TOGETHER} eyebrow="nuestro aniversario"  title="Desde que somos novios oficialmente"    index={1} />
        </div>
      </div>
    </section>
  )
}