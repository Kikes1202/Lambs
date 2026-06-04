'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronUp, ChevronDown } from 'lucide-react'

export interface ColorVariant {
  id: number
  name: string
  color: string
}

interface VariantCarouselProps {
  variants: ColorVariant[]
  activeId: number
  onSelect: (variant: ColorVariant) => void
  visibleStart: number
  onScrollUp: () => void
  onScrollDown: () => void
}

export default function VariantCarousel({
  variants,
  activeId,
  onSelect,
  visibleStart,
  onScrollUp,
  onScrollDown,
}: VariantCarouselProps) {
  const VISIBLE_COUNT = 4
  const visible = variants.slice(visibleStart, visibleStart + VISIBLE_COUNT)

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        position: 'absolute',
        right: '24px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 10,
      }}
    >
      <button
        onClick={onScrollUp}
        disabled={visibleStart === 0}
        style={{
          background: 'none',
          border: 'none',
          color: visibleStart === 0 ? 'rgba(255,255,255,0.2)' : 'white',
          cursor: visibleStart === 0 ? 'default' : 'pointer',
          padding: '4px',
        }}
        aria-label="Scroll up"
      >
        <ChevronUp size={16} />
      </button>

      <AnimatePresence mode="popLayout">
        {visible.map((v) => {
          const isActive = v.id === activeId
          return (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              onClick={() => onSelect(v)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: v.color,
                  border: isActive
                    ? '2px solid #ffffff'
                    : '2px solid rgba(255,255,255,0.25)',
                  boxShadow: isActive
                    ? '0 0 0 3px rgba(255,255,255,0.15)'
                    : 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
              />
              <span
                style={{
                  fontSize: '11px',
                  color: isActive ? '#ffffff' : 'rgba(255,255,255,0.5)',
                  fontFamily: 'DM Sans, sans-serif',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.2s',
                }}
              >
                {v.name}
              </span>
            </motion.div>
          )
        })}
      </AnimatePresence>

      <button
        onClick={onScrollDown}
        disabled={visibleStart + VISIBLE_COUNT >= variants.length}
        style={{
          background: 'none',
          border: 'none',
          color:
            visibleStart + VISIBLE_COUNT >= variants.length
              ? 'rgba(255,255,255,0.2)'
              : 'white',
          cursor:
            visibleStart + VISIBLE_COUNT >= variants.length
              ? 'default'
              : 'pointer',
          padding: '4px',
        }}
        aria-label="Scroll down"
      >
        <ChevronDown size={16} />
      </button>
    </div>
  )
}
