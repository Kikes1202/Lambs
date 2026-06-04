'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { Product } from './types'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'

const products: Product[] = [
  {
    id: 1, name: 'Camiseta Oversized', price: 'R$ 119,00', tag: 'NOVO', stock: 18,
    image: '/assets/lambs_preta_frente.jpeg',
    colors: [
      { id: 1, name: 'Essential Black', color: '#1a1a1a' },
      { id: 2, name: 'Chalk White',     color: '#f0ede8' },
      { id: 3, name: 'Faded Navy',      color: '#2d3a52' },
    ],
  },
  {
    id: 2, name: 'Moletom Cropped', price: 'R$ 189,00', tag: 'LIMITED', stock: 5,
    image: '/assets/lambs_preta_verso.jpeg',
    colors: [
      { id: 1, name: 'Washed Olive', color: '#6b7355' },
      { id: 2, name: 'Ash Grey',     color: '#9e9e9e' },
    ],
  },
  {
    id: 3, name: 'Regata Street', price: 'R$ 89,00', tag: null, stock: 24,
    image: '/assets/lambs_azul_frente.jpeg',
    colors: [
      { id: 1, name: 'Rust Overdye',    color: '#8b3a2a' },
      { id: 2, name: 'Essential Black', color: '#1a1a1a' },
    ],
  },
  {
    id: 4, name: 'Hoodie Pesado', price: 'R$ 239,00', tag: 'LIMITED', stock: 3,
    image: '/assets/lambs_azul_verso.jpeg',
    colors: [
      { id: 1, name: 'Pitch Black', color: '#0a0a0a' },
      { id: 2, name: 'Faded Navy',  color: '#2d3a52' },
      { id: 3, name: 'Chalk White', color: '#f0ede8' },
    ],
  },
  {
    id: 5, name: 'Camiseta Gráfica', price: 'R$ 129,00', tag: 'NOVO', stock: 12,
    image: '/assets/lambs_preta_frente.jpeg',
    colors: [
      { id: 1, name: 'Essential Black', color: '#1a1a1a' },
      { id: 2, name: 'Washed Olive',    color: '#6b7355' },
    ],
  },
  {
    id: 6, name: 'Calça Cargo', price: 'R$ 259,00', tag: null, stock: 9,
    image: '/assets/lambs_preta_verso.jpeg',
    colors: [
      { id: 1, name: 'Pitch Black', color: '#0a0a0a' },
      { id: 2, name: 'Khaki',       color: '#9b8b6c' },
    ],
  },
  {
    id: 7, name: 'Shorts Street', price: 'R$ 99,00', tag: null, stock: 31,
    image: '/assets/lambs_azul_frente.jpeg',
    colors: [
      { id: 1, name: 'Essential Black', color: '#1a1a1a' },
      { id: 2, name: 'Ash Grey',        color: '#9e9e9e' },
      { id: 3, name: 'Rust Overdye',    color: '#8b3a2a' },
    ],
  },
  {
    id: 8, name: 'Jaqueta Oversized', price: 'R$ 329,00', tag: 'LIMITED', stock: 2,
    image: '/assets/lambs_azul_verso.jpeg',
    colors: [
      { id: 1, name: 'Essential Black', color: '#1a1a1a' },
      { id: 2, name: 'Washed Olive',    color: '#6b7355' },
    ],
  },
]

export default function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  return (
    <section
      style={{
        width: '100%',
        background: '#000',
        padding: 'clamp(48px, 7vh, 80px) clamp(24px, 5vw, 80px)',
      }}
    >
      {/* Section header */}
      <div style={{ marginBottom: 'clamp(32px, 4vh, 56px)' }}>
        <p
          style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '11px',
            fontWeight: 400,
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.25)',
            margin: '0 0 10px',
          }}
        >
          Coleção
        </p>
        <h2
          style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(40px, 5vw, 72px)',
            color: '#c00000',
            margin: 0,
            letterSpacing: '0.04em',
            lineHeight: 1,
          }}
        >
          Drop 001
        </h2>
      </div>

      {/* Product grid — 4 columns */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 'clamp(10px, 1.5vw, 20px)',
        }}
      >
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onClick={() => setSelectedProduct(p)}
          />
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}


