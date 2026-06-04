'use client'

import type { Product } from './types'

interface ProductCardProps {
  product: Product
  onClick: () => void
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <div
      onClick={onClick}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '3 / 3.5',
        maxHeight: 'clamp(220px, 32vh, 340px)',
        borderRadius: '12px',
        overflow: 'hidden',
        cursor: 'pointer',
        background: '#fff',
        border: '1px solid rgba(255,255,255,0.08)',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.025)'
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={product.image}
        alt={product.name}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          padding: '8px 8px 0',
        }}
      />

      {/* Gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)',
        }}
      />

      {/* Tag badge */}
      {product.tag && (
        <span
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '9px',
            fontWeight: 600,
            color: '#000',
            background: '#fff',
            borderRadius: '999px',
            padding: '3px 8px',
            letterSpacing: '0.06em',
          }}
        >
          {product.tag}
        </span>
      )}

      {/* Bottom info */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        {/* Color swatches */}
        <div style={{ display: 'flex', gap: '5px' }}>
          {product.colors.map((c) => (
            <div
              key={c.id}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: c.color,
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            />
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <p
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '13px',
                fontWeight: 500,
                color: '#fff',
                margin: 0,
                lineHeight: 1.3,
              }}
            >
              {product.name}
            </p>
            <p
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '11px',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.5)',
                margin: '2px 0 0',
              }}
            >
              Drop 001
            </p>
          </div>
          <span
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: '18px',
              color: '#c00000',
              letterSpacing: '0.04em',
            }}
          >
            {product.price}
          </span>
        </div>
      </div>
    </div>
  )
}
