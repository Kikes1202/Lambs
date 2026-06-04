import type { ColorVariant } from '@/components/3d/VariantCarousel'

export interface Product {
  id: number
  name: string
  price: string
  tag: string | null
  image: string
  stock: number
  colors: ColorVariant[]
}
