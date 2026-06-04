'use client'

import { Suspense, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ShoppingCart, User, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import TShirtModel from './TShirtModel'
import VariantCarousel, { type ColorVariant } from './VariantCarousel'
import ShowcaseInfo from './ShowcaseInfo'

interface Product {
  id: number
  name: string
  price: string
  tag: string | null
  colors: ColorVariant[]
}

const products: Product[] = [
  {
    id: 1,
    name: 'Camiseta Oversized',
    price: 'R$ 119,00',
    tag: 'NOVO',
    colors: [
      { id: 1, name: 'Essential Black', color: '#1a1a1a' },
      { id: 2, name: 'Chalk White',     color: '#f0ede8' },
      { id: 3, name: 'Faded Navy',      color: '#2d3a52' },
    ],
  },
  {
    id: 2,
    name: 'Moletom Cropped',
    price: 'R$ 189,00',
    tag: 'LIMITED',
    colors: [
      { id: 1, name: 'Washed Olive', color: '#6b7355' },
      { id: 2, name: 'Ash Grey',     color: '#9e9e9e' },
    ],
  },
  {
    id: 3,
    name: 'Regata Street',
    price: 'R$ 89,00',
    tag: null,
    colors: [
      { id: 1, name: 'Rust Overdye',    color: '#8b3a2a' },
      { id: 2, name: 'Essential Black', color: '#1a1a1a' },
    ],
  },
  {
    id: 4,
    name: 'Hoodie Pesado',
    price: 'R$ 239,00',
    tag: 'LIMITED',
    colors: [
      { id: 1, name: 'Pitch Black', color: '#0a0a0a' },
      { id: 2, name: 'Faded Navy',  color: '#2d3a52' },
      { id: 3, name: 'Chalk White', color: '#f0ede8' },
    ],
  },
]

const CARDS_VISIBLE = 3

function LoadingFallback() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
      }}
    >
      <div
        style={{
          width: '36px',
          height: '36px',
          border: '2px solid rgba(255,255,255,0.15)',
          borderTopColor: '#ffffff',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
        Carregando modelo...
      </span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

export default function TShirtShowcase() {
  const [activeProduct, setActiveProduct] = useState(products[0])
  const [activeColor, setActiveColor]   = useState(products[0].colors[0])
  const [colorStart, setColorStart]     = useState(0)
  const [productStart, setProductStart] = useState(0)
  const [cursor, setCursor] = useState<'grab' | 'grabbing'>('grab')

  const rotationRef = useRef({ x: 0, y: 0 })
  const isDragging  = useRef(false)
  const lastMouse   = useRef({ x: 0, y: 0 })

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true
    lastMouse.current  = { x: e.clientX, y: e.clientY }
    setCursor('grabbing')
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return
    const dx = e.clientX - lastMouse.current.x
    const dy = e.clientY - lastMouse.current.y
    lastMouse.current = { x: e.clientX, y: e.clientY }
    rotationRef.current.y += dx * 0.01
    rotationRef.current.x = Math.max(-0.8, Math.min(0.8, rotationRef.current.x + dy * 0.01))
  }

  const handlePointerUp = () => {
    isDragging.current = false
    setCursor('grab')
  }

  const handleProductSelect = (product: Product) => {
    setActiveProduct(product)
    setActiveColor(product.colors[0])
    setColorStart(0)
    rotationRef.current = { x: 0, y: 0 }
  }

  const handleColorSelect = (color: ColorVariant) => {
    setActiveColor(color)
    rotationRef.current = { x: 0, y: 0 }
  }

  const visibleProducts = products.slice(productStart, productStart + CARDS_VISIBLE)
  const canLeft  = productStart > 0
  const canRight = productStart + CARDS_VISIBLE < products.length

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        background: '#000000',
        overflow: 'hidden',
      }}
    >
      {/* Top-right icons */}
      <div style={{ position: 'absolute', top: '24px', right: '24px', display: 'flex', gap: '16px', zIndex: 20 }}>
        <button style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', padding: '4px' }} aria-label="Carrinho">
          <ShoppingCart size={20} />
        </button>
        <button style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', padding: '4px' }} aria-label="Perfil">
          <User size={20} />
        </button>
      </div>

      {/* Left info column */}
      <ShowcaseInfo
        productName={activeProduct.name}
        colorName={activeColor.name}
        price={activeProduct.price}
        tag={activeProduct.tag}
        productId={activeProduct.id}
      />

      {/* Vertical divider */}
      <div
        style={{
          position: 'absolute',
          left: '40%',
          top: '10%',
          height: '80%',
          width: '1px',
          background: 'rgba(255,255,255,0.1)',
          zIndex: 5,
        }}
      />

      {/* Right canvas column */}
      <div
        style={{ position: 'absolute', left: '40%', top: 0, width: '60%', height: '100%', cursor }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <Canvas
          camera={{ fov: 40, position: [0, 0, 3.5] }}
          style={{ width: '100%', height: '100%', background: '#000' }}
        >
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} />
          <directionalLight position={[-3, 3, -3]} intensity={0.6} />
          <pointLight position={[0, -2, 3]} intensity={0.8} />
          <Suspense fallback={null}>
            <TShirtModel
              rotationRef={rotationRef}
              isDragging={isDragging}
              variantColor={activeColor.color}
            />
          </Suspense>
        </Canvas>

        {/* 360° badge */}
        <div
          style={{
            position: 'absolute',
            top: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(255,255,255,0.95)',
            color: '#000',
            borderRadius: '999px',
            padding: '6px 14px',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '12px',
            fontWeight: 500,
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          <RotateCcw size={12} />
          360° View
        </div>
      </div>

      {/* Color picker — vertical, right side (original position) */}
      <VariantCarousel
        variants={activeProduct.colors}
        activeId={activeColor.id}
        onSelect={handleColorSelect}
        visibleStart={colorStart}
        onScrollUp={() => setColorStart((s) => Math.max(0, s - 1))}
        onScrollDown={() => setColorStart((s) => Math.min(activeProduct.colors.length - 1, s + 1))}
      />

      {/* Product carousel — horizontal, bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: '28px',
          left: 0,
          right: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          zIndex: 10,
          padding: '0 64px',
        }}
      >
        <button
          onClick={() => setProductStart((s) => Math.max(0, s - 1))}
          disabled={!canLeft}
          style={{
            background: 'none',
            border: 'none',
            color: canLeft ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.15)',
            cursor: canLeft ? 'pointer' : 'default',
            padding: '6px',
            flexShrink: 0,
          }}
          aria-label="Produto anterior"
        >
          <ChevronLeft size={18} />
        </button>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((p) => {
              const isActive = p.id === activeProduct.id
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => handleProductSelect(p)}
                  style={{
                    background: isActive ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.02)',
                    border: isActive ? '1px solid rgba(255,255,255,0.22)' : '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '12px',
                    padding: '12px 18px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    minWidth: '160px',
                    position: 'relative',
                    transition: 'background 0.2s, border 0.2s',
                  }}
                >
                  {/* Color swatches preview */}
                  <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
                    {p.colors.slice(0, 3).map((c) => (
                      <div
                        key={c.id}
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: c.color,
                          border: '1px solid rgba(255,255,255,0.15)',
                        }}
                      />
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    <span
                      style={{
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: '12px',
                        fontWeight: 500,
                        color: isActive ? '#ffffff' : 'rgba(255,255,255,0.45)',
                        whiteSpace: 'nowrap',
                        transition: 'color 0.2s',
                      }}
                    >
                      {p.name}
                    </span>
                    <span
                      style={{
                        fontFamily: 'Bebas Neue, sans-serif',
                        fontSize: '15px',
                        color: isActive ? '#c00000' : 'rgba(255,255,255,0.25)',
                        letterSpacing: '0.04em',
                        transition: 'color 0.2s',
                      }}
                    >
                      {p.price}
                    </span>
                  </div>

                  {p.tag && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '7px',
                        right: '8px',
                        fontSize: '8px',
                        fontFamily: 'DM Sans, sans-serif',
                        fontWeight: 600,
                        color: '#000',
                        background: '#fff',
                        borderRadius: '999px',
                        padding: '2px 6px',
                        letterSpacing: '0.06em',
                      }}
                    >
                      {p.tag}
                    </span>
                  )}
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        <button
          onClick={() => setProductStart((s) => Math.min(products.length - CARDS_VISIBLE, s + 1))}
          disabled={!canRight}
          style={{
            background: 'none',
            border: 'none',
            color: canRight ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.15)',
            cursor: canRight ? 'pointer' : 'default',
            padding: '6px',
            flexShrink: 0,
          }}
          aria-label="Próximo produto"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <Suspense fallback={<LoadingFallback />}>
        <span style={{ display: 'none' }} />
      </Suspense>
    </div>
  )
}
