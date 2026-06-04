'use client'

import { Suspense, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { RotateCcw } from 'lucide-react'
import TShirtModel from '@/components/3d/TShirtModel'

export default function TShirtViewer({ color }: { color: string }) {
  const [cursor, setCursor] = useState<'grab' | 'grabbing'>('grab')
  const rotationRef = useRef({ x: 0, y: 0 })
  const isDragging  = useRef(false)
  const lastMouse   = useRef({ x: 0, y: 0 })

  const onDown = (e: React.PointerEvent) => {
    isDragging.current = true
    lastMouse.current  = { x: e.clientX, y: e.clientY }
    setCursor('grabbing')
  }
  const onMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return
    const dx = e.clientX - lastMouse.current.x
    const dy = e.clientY - lastMouse.current.y
    lastMouse.current = { x: e.clientX, y: e.clientY }
    rotationRef.current.y += dx * 0.01
    rotationRef.current.x = Math.max(-0.8, Math.min(0.8, rotationRef.current.x + dy * 0.01))
  }
  const onUp = () => { isDragging.current = false; setCursor('grab') }

  return (
    <div
      style={{ width: '100%', height: '100%', position: 'relative', cursor }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={onUp}
    >
      <Canvas
        camera={{ fov: 40, position: [0, 0, 3.5] }}
        gl={{ alpha: true }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        <ambientLight intensity={1.8} />
        <directionalLight position={[5, 5, 5]} intensity={3.0} />
        <directionalLight position={[-3, 3, -3]} intensity={2.0} />
        <pointLight position={[0, -2, 3]} intensity={2.0} />
        <Suspense fallback={null}>
          <TShirtModel rotationRef={rotationRef} isDragging={isDragging} variantColor={color} />
        </Suspense>
      </Canvas>

      <div
        style={{
          position: 'absolute',
          bottom: '16px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(255,255,255,0.9)',
          color: '#000',
          borderRadius: '999px',
          padding: '5px 12px',
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '11px',
          fontWeight: 500,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        <RotateCcw size={10} />
        360° View
      </div>
    </div>
  )
}
