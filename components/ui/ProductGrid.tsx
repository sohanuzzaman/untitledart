import ProductCard from './ProductCard'
import { getFeaturedProducts } from '@/lib/products'

interface ProductGridProps {
  products?: ReturnType<typeof getFeaturedProducts>
  showTitle?: boolean
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, showTitle = false }) => {
  const displayProducts = products || getFeaturedProducts()
  
  return (
    <section className={showTitle ? "page-container" : ""}>
      {showTitle && (
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Featured Collection</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover extraordinary works from our curated selection by Claes Lundin
          </p>
        </div>
      )}
      
      <div className="product-grid">
        {displayProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default ProductGrid
