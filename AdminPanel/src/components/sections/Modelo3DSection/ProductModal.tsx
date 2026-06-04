'use client'

import { lazy, Suspense, useEffect, useState } from 'react'
import { X, Image, Box } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { ColorVariant } from '@/components/3d/VariantCarousel'
import type { Product } from './types'

const TShirtViewer = lazy(() => import('./TShirtViewer'))

const SIZES = ['P', 'M', 'G', 'GG', 'XGG']

interface ProductModalProps {
  product: Product
  onClose: () => void
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [activeColor, setActiveColor] = useState<ColorVariant>(product.colors[0])
  const [activeSize, setActiveSize]   = useState('M')
  const [qty, setQty]                 = useState(1)
  const [is3D, setIs3D]               = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    setActiveColor(product.colors[0])
    setActiveSize('M')
    setQty(1)
    setIs3D(false)
  }, [product])

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div
      onClick={handleOverlayClick}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: 'rgba(0,0,0,0.82)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        style={{
          width: '88vw',
          height: '86vh',
          background: '#0c0c0c',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '16px',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
        }}
      >
        {/* ── Close ── */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: '16px', right: '16px', zIndex: 20,
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '50%', width: '34px', height: '34px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'rgba(255,255,255,0.6)',
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
          aria-label="Fechar"
        >
          <X size={15} />
        </button>

        {/* ── LEFT — info + selectors ── */}
        <div
          style={{
            width: '38%',
            flexShrink: 0,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            padding: '36px 36px',
            gap: '20px',
            overflowY: 'auto',
          }}
        >
          {/* Header */}
          <div>
            <p style={{
              fontFamily: 'DM Sans, sans-serif', fontSize: '10px', fontWeight: 400,
              letterSpacing: '0.4em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.22)', margin: '0 0 8px',
            }}>
              Drop 001
            </p>
            <h2 style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(36px, 4vw, 58px)',
              color: '#c00000', margin: 0, lineHeight: 1, letterSpacing: '0.03em',
            }}>
              {product.name}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '10px' }}>
              <span style={{
                fontFamily: 'Bebas Neue, sans-serif', fontSize: '28px',
                color: '#fff', letterSpacing: '0.04em',
              }}>
                {product.price}
              </span>
              {product.tag && (
                <span style={{
                  fontFamily: 'DM Sans, sans-serif', fontSize: '9px', fontWeight: 600,
                  color: '#000', background: '#fff', borderRadius: '999px',
                  padding: '3px 8px', letterSpacing: '0.06em',
                }}>
                  {product.tag}
                </span>
              )}
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)' }} />

          {/* Size selector */}
          <div>
            <p style={{
              fontFamily: 'DM Sans, sans-serif', fontSize: '10px', fontWeight: 500,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.3)', margin: '0 0 12px',
            }}>
              Tamanho — <span style={{ color: '#fff' }}>{activeSize}</span>
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {SIZES.map((s) => {
                const isActive = s === activeSize
                return (
                  <button
                    key={s}
                    onClick={() => setActiveSize(s)}
                    style={{
                      fontFamily: 'DM Sans, sans-serif', fontSize: '12px', fontWeight: 500,
                      width: '44px', height: '44px', borderRadius: '8px',
                      border: isActive ? '1px solid rgba(255,255,255,0.6)' : '1px solid rgba(255,255,255,0.12)',
                      background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
                      color: isActive ? '#fff' : 'rgba(255,255,255,0.4)',
                      cursor: 'pointer', transition: 'all 0.15s',
                    }}
                  >
                    {s}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Color selector */}
          <div>
            <p style={{
              fontFamily: 'DM Sans, sans-serif', fontSize: '10px', fontWeight: 500,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.3)', margin: '0 0 12px',
            }}>
              Cor — <span style={{ color: '#fff' }}>{activeColor.name}</span>
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {product.colors.map((c) => {
                const isActive = c.id === activeColor.id
                return (
                  <button
                    key={c.id}
                    onClick={() => setActiveColor(c)}
                    title={c.name}
                    style={{
                      width: '28px', height: '28px', borderRadius: '50%',
                      backgroundColor: c.color,
                      border: isActive ? '2px solid #fff' : '2px solid rgba(255,255,255,0.18)',
                      boxShadow: isActive ? '0 0 0 3px rgba(255,255,255,0.12)' : 'none',
                      cursor: 'pointer', padding: 0,
                      transition: 'border-color 0.15s, box-shadow 0.15s',
                    }}
                  />
                )
              })}
            </div>
          </div>

          {/* Quantity + stock */}
          <div>
            <p style={{
              fontFamily: 'DM Sans, sans-serif', fontSize: '10px', fontWeight: 500,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.3)', margin: '0 0 12px',
            }}>
              Quantidade
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0',
                border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', overflow: 'hidden',
              }}>
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{
                    width: '36px', height: '36px', background: 'transparent', border: 'none',
                    color: qty <= 1 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.7)',
                    fontSize: '18px', cursor: qty <= 1 ? 'default' : 'pointer',
                    fontFamily: 'DM Sans, sans-serif', transition: 'color 0.15s',
                  }}
                >
                  −
                </button>
                <span style={{
                  minWidth: '32px', textAlign: 'center',
                  fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: 500, color: '#fff',
                  borderLeft: '1px solid rgba(255,255,255,0.1)', borderRight: '1px solid rgba(255,255,255,0.1)',
                  padding: '0 8px', lineHeight: '36px',
                }}>
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  style={{
                    width: '36px', height: '36px', background: 'transparent', border: 'none',
                    color: qty >= product.stock ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.7)',
                    fontSize: '18px', cursor: qty >= product.stock ? 'default' : 'pointer',
                    fontFamily: 'DM Sans, sans-serif', transition: 'color 0.15s',
                  }}
                >
                  +
                </button>
              </div>
              {product.stock <= 5 ? (
                <span style={{
                  fontFamily: 'DM Sans, sans-serif', fontSize: '11px', fontWeight: 600,
                  color: '#fff', background: '#c00000',
                  borderRadius: '6px', padding: '4px 10px',
                  letterSpacing: '0.02em', whiteSpace: 'nowrap',
                }}>
                  ⚠ Apenas {product.stock} em estoque
                </span>
              ) : (
                <span style={{
                  fontFamily: 'DM Sans, sans-serif', fontSize: '11px', fontWeight: 400,
                  color: 'rgba(255,255,255,0.45)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '6px', padding: '4px 10px',
                  whiteSpace: 'nowrap',
                }}>
                  {product.stock} em estoque
                </span>
              )}
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)' }} />

          {/* Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button
              style={{
                fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: 500,
                color: '#fff', background: 'transparent',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '10px', padding: '13px 0', width: '100%',
                cursor: 'pointer', transition: 'border-color 0.2s, background 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)' }}
            >
              Adicionar ao Carrinho
            </button>
            <button
              style={{
                fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: 500,
                color: '#000', background: '#fff', border: 'none',
                borderRadius: '10px', padding: '14px 0', width: '100%',
                cursor: 'pointer', transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.88' }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
            >
              Comprar Agora
            </button>
          </div>
        </div>

        {/* ── Divider ── */}
        <div style={{
          width: '1px', background: 'rgba(255,255,255,0.07)',
          alignSelf: 'stretch', margin: '4% 0', flexShrink: 0,
        }} />

        {/* ── RIGHT — image / 3D ── */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>

          {/* Toggle */}
          <div style={{
            position: 'absolute', top: '16px', left: '50%',
            transform: 'translateX(-50%)', zIndex: 10,
            display: 'flex',
            background: 'rgba(10,10,10,0.75)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '999px', padding: '3px', gap: '2px',
            backdropFilter: 'blur(8px)',
          }}>
            {([
              { label: 'Foto', icon: <Image size={11} />, value: false },
              { label: '3D',   icon: <Box size={11} />,   value: true  },
            ] as const).map(({ label, icon, value }) => (
              <button
                key={label}
                onClick={() => setIs3D(value)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  padding: '5px 12px', borderRadius: '999px', border: 'none',
                  cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
                  fontSize: '11px', fontWeight: 500, transition: 'background 0.2s, color 0.2s',
                  background: is3D === value ? 'rgba(255,255,255,0.15)' : 'transparent',
                  color: is3D === value ? '#fff' : 'rgba(255,255,255,0.5)',
                }}
              >
                {icon}{label}
              </button>
            ))}
          </div>

          {/* Media */}
          <AnimatePresence mode="wait">
            {is3D ? (
              <motion.div key="3d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }} style={{ position: 'absolute', inset: 0 }}>
                <Suspense fallback={
                  <div style={{ width: '100%', height: '100%', background: '#0c0c0c', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>Carregando...</span>
                  </div>
                }>
                  <TShirtViewer color={activeColor.color} />
                </Suspense>
              </motion.div>
            ) : (
              <motion.div key="photo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }} style={{ position: 'absolute', inset: 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.image} alt={product.name}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', background: '#fff' }} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}
