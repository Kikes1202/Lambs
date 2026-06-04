'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { ShoppingBag, Images, Instagram, MessageCircle, LogIn } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Dock, { type DockItemDef } from '@/components/ui/Dock'

const LightRays = dynamic(() => import('@/components/ui/LightRays'), { ssr: false })

export default function HeroSection() {
  const videoRef  = useRef<HTMLVideoElement>(null)
  const hasPlayed = useRef(false)
  const [dockVisible, setDockVisible] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || hasPlayed.current) return
    video.pause()

    const play = () => {
      if (hasPlayed.current) return
      hasPlayed.current = true
      video.playbackRate = 2.5
      video.play().catch(() => {})
      setTimeout(() => setDockVisible(true), 1000)
    }

    if (document.readyState === 'complete') {
      play()
    } else {
      window.addEventListener('load', play, { once: true })
      return () => window.removeEventListener('load', play)
    }
  }, [])

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  const dockItems: DockItemDef[] = [
    { icon: <LogIn size={18} />,         label: 'Entrar',    onClick: () => window.location.href = '/dashboard' },
    { icon: <ShoppingBag size={18} />,   label: 'Comprar',   onClick: () => scrollTo('[data-section="showcase"]') },
    { icon: <Images size={18} />,        label: 'Galeria',   onClick: () => scrollTo('[data-section="gallery"]') },
    { icon: <Instagram size={18} />,     label: 'Instagram', onClick: () => window.open('https://instagram.com/lambs.clothing', '_blank') },
    { icon: <MessageCircle size={18} />, label: 'WhatsApp',  onClick: () => window.open('https://wa.me/5521999999999', '_blank') },
  ]

  return (
    <section
      style={{
        width: '100vw',
        height: '100vh',
        background: '#000',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* LightRays */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <LightRays
          raysOrigin="top-center" raysColor="#ffffff" raysSpeed={1}
          lightSpread={2} rayLength={3} followMouse mouseInfluence={0.1}
          noiseAmount={0} distortion={0} pulsating fadeDistance={0.6} saturation={0}
        />
      </div>

      {/* Vídeo */}
      <video
        ref={videoRef}
        src="/assets/Lambs3d.webm"
        muted playsInline preload="auto"
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'contain', transform: 'scale(1.55)', zIndex: 1,
          mixBlendMode: 'screen', filter: 'contrast(2.5) brightness(1.2)',
          pointerEvents: 'none', userSelect: 'none',
        }}
      />

      {/* Dock — centralizado abaixo do logo */}
      <div
        style={{
          position: 'absolute',
          top: '62%',
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 4,
          pointerEvents: dockVisible ? 'auto' : 'none',
        }}
      >
        <AnimatePresence>
          {dockVisible && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <Dock items={dockItems} baseItemSize={44} magnification={66} distance={160} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fog na base */}
      <div
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: '20%', zIndex: 3,
          background: 'linear-gradient(to top, #000 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />
    </section>
  )
}
