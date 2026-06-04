'use client'

import { AnimatePresence, motion } from 'framer-motion'

interface ShowcaseInfoProps {
  productName: string
  colorName: string
  price: string
  tag: string | null
  productId: number
}

export default function ShowcaseInfo({ productName, colorName, price, tag, productId }: ShowcaseInfoProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: '40%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 48px',
        zIndex: 10,
      }}
    >
      {/* Nav */}
      <nav style={{ display: 'flex', gap: '16px', marginBottom: '48px' }}>
        <span
          style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '13px',
            fontWeight: 500,
            color: '#ffffff',
            border: '1px solid rgba(255,255,255,0.7)',
            borderRadius: '999px',
            padding: '4px 14px',
          }}
        >
          Products
        </span>
        <span
          style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '13px',
            fontWeight: 400,
            color: 'rgba(255,255,255,0.5)',
            padding: '4px 0',
            cursor: 'pointer',
          }}
        >
          Contact
        </span>
      </nav>

      {/* Animated content keyed to product */}
      <AnimatePresence mode="wait">
        <motion.div
          key={productId}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
        >
          {/* Headline */}
          <h1
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(52px, 6vw, 80px)',
              lineHeight: 1.0,
              color: '#c00000',
              margin: 0,
              letterSpacing: '0.02em',
            }}
          >
            Drop 001
            <br />
            {productName}
          </h1>

          {/* Color name */}
          <p
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '12px',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.55)',
              letterSpacing: '0.08em',
              margin: 0,
            }}
          >
            {colorName} · 100% Algodão · Oversized · Premium
          </p>

          {/* Description */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <p
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '14px',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.7)',
                margin: 0,
              }}
            >
              Corte relaxado · Fit Unissex
            </p>
            <p
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '14px',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.7)',
                margin: 0,
              }}
            >
              Tecido respirável para o dia a dia
            </p>
          </div>

          {/* Sizes */}
          <p
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '12px',
              fontWeight: 400,
              color: 'rgba(255,255,255,0.45)',
              margin: 0,
            }}
          >
            Disponível em S, M, L, XL, XXL
          </p>

          {/* CTA outline */}
          <button
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '13px',
              fontWeight: 400,
              color: '#ffffff',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.6)',
              borderRadius: '999px',
              padding: '10px 22px',
              cursor: 'pointer',
              width: 'fit-content',
              transition: 'background 0.2s, color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#ffffff'
              e.currentTarget.style.color = '#000000'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = '#ffffff'
            }}
          >
            Smooth Cotton Experience →
          </button>

          {/* Price + buy */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '8px' }}>
            <span
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: '36px',
                color: '#ffffff',
                letterSpacing: '0.04em',
              }}
            >
              {price}
            </span>
            <button
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '14px',
                fontWeight: 500,
                color: '#000000',
                background: '#ffffff',
                border: 'none',
                borderRadius: '999px',
                padding: '12px 28px',
                cursor: 'pointer',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.88' }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
            >
              Comprar Agora
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
