import dynamic from 'next/dynamic'

const HeroSection = dynamic(
  () => import('@/components/sections/HeroSection'),
  { ssr: false, loading: () => <div style={{ background: '#000', height: '100vh' }} /> }
)

const LookbookSection = dynamic(
  () => import('@/components/sections/LookbookSection'),
  { ssr: false, loading: () => <div style={{ background: '#000', height: '100vh' }} /> }
)

const Modelo3DSection = dynamic(
  () => import('@/components/sections/Modelo3DSection'),
  { ssr: false, loading: () => <div style={{ background: '#000', height: '100vh' }} /> }
)

const FooterSection = dynamic(
  () => import('@/components/sections/FooterSection'),
  { ssr: false, loading: () => <div style={{ background: '#000' }} /> }
)

export default function RootPage() {
  return (
    <div style={{ overflowY: 'scroll', height: '100vh', background: '#000', scrollSnapType: 'y proximity' }}>
      <section style={{ scrollSnapAlign: 'start', height: '100vh' }}>
        <HeroSection />
      </section>
      <section data-section="gallery" style={{ scrollSnapAlign: 'start', height: '100vh' }}>
        <LookbookSection />
      </section>
      <section data-section="showcase" style={{ scrollSnapAlign: 'start' }}>
        <Modelo3DSection />
      </section>
      <FooterSection />
    </div>
  )
}
