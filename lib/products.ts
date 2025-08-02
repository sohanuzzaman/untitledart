import { Product, ProductDisplay } from '@/types'
import productsData from './products.json'

// Convert raw product data to display format
export const convertToDisplayProduct = (product: Product): ProductDisplay => {
  // Get the base variant (usually the first one without frame)
  const baseVariant = product.variants.find(v => v.frame === "No Frame") || product.variants[0]
  
  // Get the framed variant to show original price
  const framedVariant = product.variants.find(v => v.frame === "Black Frame" || v.frame === "White Frame")
  
  return {
    id: product.handle,
    title: product.title,
    artist: product.vendor,
    price: baseVariant.price,
    originalPrice: framedVariant ? framedVariant.price : undefined,
    imageUrl: `/images/products/${baseVariant.image}`,
    category: getProductCategory(product.title),
    isOnSale: framedVariant ? baseVariant.price < framedVariant.price : false,
    handle: product.handle,
    description: product.description,
    variants: product.variants,
    images: product.images.map(img => `/images/products/${img}`)
  }
}

// Determine category based on title
const getProductCategory = (title: string): string => {
  if (title.includes('Geo')) return 'Geometric'
  if (title.includes('Zulu')) return 'Abstract'
  if (title.includes('Outside')) return 'Nature'
  if (title.includes('Ubuntu')) return 'Contemporary'
  return 'Art Print'
}

// Get all products in display format
export const getAllProducts = (): ProductDisplay[] => {
  return (productsData as Product[]).map(convertToDisplayProduct)
}

// Get featured products (first 8)
export const getFeaturedProducts = (): ProductDisplay[] => {
  return getAllProducts().slice(0, 8)
}

// Get product by handle
export const getProductByHandle = (handle: string): ProductDisplay | undefined => {
  const product = (productsData as Product[]).find(p => p.handle === handle)
  return product ? convertToDisplayProduct(product) : undefined
}

// Get products by category
export const getProductsByCategory = (category: string): ProductDisplay[] => {
  return getAllProducts().filter(product => 
    category === 'All' || product.category === category
  )
}

// Get unique categories
export const getCategories = (): string[] => {
  const categories = getAllProducts().map(p => p.category)
  return ['All', ...Array.from(new Set(categories))]
}
