import { useEffect, useRef } from 'react'

export function AmbientParticles() {
  const ref = useRef(null)

  useEffect(() => {
    const c = ref.current; if (!c) return
    const els = []
    for (let i = 0; i < 14; i++) {
      const d = document.createElement('div')
      const sz = Math.random() * 8 + 4
      const dur = Math.random() * 16 + 18
      const del = Math.random() * 20
      d.style.cssText = `
        position:absolute; width:${sz}px; height:${sz}px;
        left:${Math.random()*100}%;
        opacity:0;
        animation: drift ${dur}s ${del}s ease-in-out infinite;
        pointer-events:none;
        color: rgba(154,127,90,${0.15 + Math.random()*0.2});
        font-size:${sz}px;
      `
      d.textContent = Math.random() > 0.5 ? '♡' : '✦'
      c.appendChild(d); els.push(d)
    }
    return () => els.forEach(e => e.remove())
  }, [])

  return <div ref={ref} className="fixed inset-0 overflow-hidden no-pointer z-0" aria-hidden/>
}
