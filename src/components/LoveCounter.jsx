import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function TimeUnit({ value, label }) {
  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <div className="relative">
        <div
          className="text-4xl sm:text-5xl md:text-6xl font-display font-black tabular-nums leading-none"
          style={{
            background: 'linear-gradient(135deg, #FF4D8D, #C084FC)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: 'none',
            filter: 'drop-shadow(0 0 20px rgba(255,77,141,0.4))',
          }}
        >
          {String(value).padStart(2, '0')}
        </div>
      </div>
      <span
        className="text-xs sm:text-sm tracking-widest uppercase mt-1 font-light"
        style={{ color: 'rgba(240,230,255,0.6)' }}
      >
        {label}
      </span>
    </motion.div>
  )
}

function Separator() {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const t = setInterval(() => setVisible(v => !v), 1000)
    return () => clearInterval(t)
  }, [])
  return (
    <span
      className="text-3xl font-bold self-start mt-1 transition-opacity duration-300"
      style={{ color: '#FF4D8D', opacity: visible ? 1 : 0.2 }}
    >
      :
    </span>
  )
}

function getDiff(from) {
  const now = new Date()
  const start = new Date(from)
  const diff = now - start

  if (diff < 0) return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0, totalDays: 0 }

  const totalSeconds = Math.floor(diff / 1000)
  const totalMinutes = Math.floor(totalSeconds / 60)
  const totalHours = Math.floor(totalMinutes / 60)
  const totalDays = Math.floor(totalHours / 24)

  const years = Math.floor(totalDays / 365)
  const months = Math.floor((totalDays % 365) / 30)
  const days = totalDays % 30
  const hours = totalHours % 24
  const minutes = totalMinutes % 60
  const seconds = totalSeconds % 60

  return { years, months, days, hours, minutes, seconds, totalDays }
}

export function LoveCounter({ fromDate, title, subtitle, emoji = '💕' }) {
  const [time, setTime] = useState(() => getDiff(fromDate))

  useEffect(() => {
    const t = setInterval(() => setTime(getDiff(fromDate)), 1000)
    return () => clearInterval(t)
  }, [fromDate])

  return (
    <div className="text-center w-full">
      <div className="mb-6">
        <span className="text-3xl">{emoji}</span>
        <h3
          className="font-display font-bold text-2xl sm:text-3xl mt-2"
          style={{ color: 'var(--blush)' }}
        >
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm mt-1" style={{ color: 'rgba(240,230,255,0.5)' }}>
            {subtitle}
          </p>
        )}
      </div>

      {/* Total days badge */}
      <motion.div
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
        style={{
          background: 'linear-gradient(135deg, rgba(255,77,141,0.15), rgba(192,132,252,0.15))',
          border: '1px solid rgba(255,77,141,0.3)',
        }}
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span style={{ color: 'var(--rose-fire)' }} className="font-bold text-lg">
          {time.totalDays.toLocaleString()}
        </span>
        <span className="text-sm" style={{ color: 'rgba(240,230,255,0.7)' }}>días juntos</span>
      </motion.div>

      {/* Main counter */}
      <div className="flex items-start justify-center gap-3 sm:gap-5 flex-wrap">
        {time.years > 0 && <TimeUnit value={time.years} label="años" />}
        {time.years > 0 && <Separator />}
        <TimeUnit value={time.months} label="meses" />
        <Separator />
        <TimeUnit value={time.days} label="días" />
        <Separator />
        <TimeUnit value={time.hours} label="horas" />
        <Separator />
        <TimeUnit value={time.minutes} label="min" />
        <Separator />
        <TimeUnit value={time.seconds} label="seg" />
      </div>
    </div>
  )
}
