import { Carousel }   from '../components/Carousel'
import { Proposal }   from '../components/Proposal'
import { Counters }   from '../components/Counters'
import { LoveLetter } from '../components/LoveLetter'
import { HeartQR }    from '../components/HeartQR'
import { Gallery }    from '../components/Gallery'
import { MusicPlayer } from '../components/MusicPlayer'
import { FloatingParticles } from '../components/FloatingParticles'

export function AnniversaryPage() {
  return (
    <div className="relative min-h-screen" style={{ background: 'var(--bg)' }}>
      <FloatingParticles />
      
      {/* Hero Carousel — fullscreen */}
      <Carousel />

      <main className="relative z-10">
        {/* Propuesta */}
        <section id="proposal">
          <Proposal />
        </section>

        {/* Separador */}
        <div className="line-divider mx-auto" style={{ maxWidth: 320, margin: '48px auto' }} />

        {/* Contadores */}
        <section id="counters">
          <Counters />
        </section>

        {/* Separador */}
        <div className="line-divider mx-auto" style={{ maxWidth: 320, margin: '48px auto' }} />

        {/* Carta */}
        <section id="letter">
          <LoveLetter />
        </section>

        {/* Separador */}
        <div className="line-divider mx-auto" style={{ maxWidth: 320, margin: '48px auto' }} />

        {/* Galería */}
        <section id="gallery">
          <Gallery />
        </section>

        {/* Separador más grande entre Galería y QR */}
        <div className="line-divider mx-auto" style={{ maxWidth: 240, margin: '64px auto' }} />

        {/* QR - Corregido el id y añadido padding superior */}
        <section id="qr" style={{ paddingTop: '20px' }}>
          <HeartQR />
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-24 px-4" style={{ borderTop: '1px solid var(--border)', marginTop: '20px' }}>
        <div className="heartbeat inline-block mb-6" style={{ fontSize: 22, opacity: 0.6 }}>❤️</div>
        <p className="font-display" style={{ color: 'var(--text2)', fontSize: 15, letterSpacing: '0.08em', fontStyle: 'italic' }}>
          hecho con amor, para siempre
        </p>
        <p className="mt-3" style={{ color: 'var(--text3)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          {new Date().getFullYear()}
        </p>
      </footer>

      {/* Reproductor flotante */}
      <MusicPlayer />
    </div>
  )
}