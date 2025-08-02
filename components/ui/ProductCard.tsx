import Image from 'next/image'
import Link from 'next/link'
import { ProductDisplay } from '@/types'

interface ProductCardProps {
  product: ProductDisplay
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { title, artist, price, originalPrice, imageUrl, isOnSale, handle } = product

  return (
    <Link href={`/products/${handle}`} className="group cursor-pointer block">
      {/* Product Image */}
      <div className="relative overflow-hidden rounded-md mb-4">
        <Image
          src={imageUrl}
          alt={`${title} by ${artist}`}
          width={500}
          height={500}
          className="object-cover w-full aspect-[1/1] transition-transform duration-300 group-hover:scale-105"
        />
        {isOnSale && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded uppercase tracking-wide">
            Sale
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-1">
        <h3 className="font-medium text-black group-hover:text-gray-600 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-600">
          by {artist}
        </p>
        <div className="flex items-center space-x-2">
          <span className="text-base font-semibold text-black">
            ${price.toLocaleString()}
          </span>
          {originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

export default ProductCard
