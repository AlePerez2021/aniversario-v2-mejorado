import { useState } from 'react'
import confetti from 'canvas-confetti'

export const useChangeElements = () => {
  const [index, setIndex] = useState(0)
  const [textP, setTextP] = useState('Vamos, respóndeme…')
  const [image, setImage] = useState('https://i.pinimg.com/originals/f6/a5/f7/f6a5f7ddff1f05cbcc560256b9f98c2e.gif')
  const [answered, setAnswered] = useState(false)

  const options = [
    '¿Segura?', '¿Segurisíma?', '¿Estás completamente segura?',
    '¿No te arrepentirás?', '¿Pero si estás segura?', 'No hay vuelta atrás…',
    'No hay devoluciones', 'No hay garantías', 'No hay reembolsos',
    'No hay cambios', 'No hay nada', 'No hay…', '¿Que no hay?'
  ]

  const handleButtonNo = () => {
    const next = (index + 1) % options.length
    setIndex(next)
    setImage('https://media.tenor.com/ivKWdfdbV3EAAAAi/goma-goma-cat.gif')
    setTextP(options[index])
  }

  const handleButtonYes = () => {
    setImage('https://i.pinimg.com/originals/e4/9d/7b/e49d7b7e965f09e31b498314b02e3662.gif')
    setTextP('Gracias por aceptar, te amo mucho ♡')
    setAnswered(true)
    const end = Date.now() + 2500
    const frame = () => {
      confetti({ particleCount: 3, angle: 60,  spread: 55, origin: { x: 0 }, colors: ['#C4A882','#E8DDD0','#9A7F5A'] })
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#C4A882','#E8DDD0','#9A7F5A'] })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
  }

  return { handleButtonNo, handleButtonYes, textP, image, answered }
}
