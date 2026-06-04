import dynamic from 'next/dynamic'

const ProductGrid = dynamic(
  () => import('./ProductGrid'),
  { ssr: false, loading: () => <div style={{ background: '#000', minHeight: '100vh' }} /> }
)

export default function Modelo3DSection() {
  return <ProductGrid />
}
