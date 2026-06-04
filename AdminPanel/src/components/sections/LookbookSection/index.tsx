'use client'

import ImageSlider3D from '@/components/lightswind/3d-image-slider'

const LOOKBOOK_IMAGES = [
  '/assets/lookbook-1.jpeg',
  '/assets/lookbook-2.jpeg',
  '/assets/lookbook-3.jpeg',
  '/assets/lookbook-4.jpeg',
  '/assets/lookbook-5.jpeg',
  '/assets/lookbook-6.jpeg',
  '/assets/lookbook-7.jpeg',
  '/assets/lookbook-8.jpeg',
  '/assets/lookbook-9.jpeg',
]

export default function LookbookSection() {
  return (
    <section
      style={{
        width: '100vw',
        height: '100vh',
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Slider ocupa tudo */}
      <div style={{ width: '100%', height: '100%' }}>
        <ImageSlider3D
          images={LOOKBOOK_IMAGES}
          duration={28}
          cardWidth="34em"
          cardAspectRatio="3/4"
          perspective="50em"
          withMask
        />
      </div>

      {/* Bottom fog */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '20%',
          background: 'linear-gradient(to top, #000 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />
    </section>
  )
}
