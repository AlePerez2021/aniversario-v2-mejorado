import { useEffect, useRef } from 'react'

const HEART_COUNT = 18

export function FloatingHearts() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const hearts = []

    for (let i = 0; i < HEART_COUNT; i++) {
      const heart = document.createElement('div')
      const size = Math.random() * 18 + 8
      const left = Math.random() * 100
      const delay = Math.random() * 12
      const duration = Math.random() * 10 + 12
      const opacity = Math.random() * 0.4 + 0.1
      const color = Math.random() > 0.5 ? '#FF4D8D' : '#C084FC'

      heart.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}">
        <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/>
      </svg>`

      heart.style.cssText = `
        position: absolute;
        left: ${left}%;
        bottom: -50px;
        opacity: ${opacity};
        animation: float-heart ${duration}s ease-in ${delay}s infinite;
        pointer-events: none;
      `

      container.appendChild(heart)
      hearts.push(heart)
    }

    return () => {
      hearts.forEach(h => h.remove())
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    />
  )
}
