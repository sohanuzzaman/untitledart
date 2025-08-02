export interface ProductVariant {
  size: string
  frame: string
  sku?: number | string | null
  price: number
  image: string
  position: number
}

export interface Product {
  handle: string
  title: string
  description: string
  vendor: string
  type?: number | string | null
  options: string[]
  variants: ProductVariant[]
  images: string[]
}

export interface Artist {
  id: string
  name: string
  bio: string
  imageUrl: string
  nationality: string
  birthYear: number
}

// Simplified product interface for display
export interface ProductDisplay {
  id: string
  title: string
  artist: string
  price: number
  originalPrice?: number
  imageUrl: string
  category: string
  isOnSale?: boolean
  handle: string
  description: string
  variants: ProductVariant[]
  images: string[]
}
