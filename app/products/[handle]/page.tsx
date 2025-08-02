'use client'

import { useState } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Header from '@/components/common/Header'
import Footer from '@/components/common/Footer'
import AnnouncementBar from '@/components/common/AnnouncementBar'
import { getProductByHandle } from '@/lib/products'
import { ProductVariant } from '@/types'

interface ProductPageProps {
  params: {
    handle: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductByHandle(params.handle)
  
  if (!product) {
    notFound()
  }

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0])
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  // Get unique sizes and frames
  const uniqueSizes = Array.from(new Set(product.variants.map(v => v.size)))
  const uniqueFrames = Array.from(new Set(product.variants.map(v => v.frame)))

  // Get available frames for selected size
  const availableFrames = uniqueFrames.filter(frame => 
    product.variants.some(v => v.size === selectedVariant.size && v.frame === frame)
  )

  const handleSizeChange = (size: string) => {
    const newVariant = product.variants.find(v => v.size === size && v.frame === selectedVariant.frame) ||
                      product.variants.find(v => v.size === size)
    if (newVariant) {
      setSelectedVariant(newVariant)
    }
  }

  const handleFrameChange = (frame: string) => {
    const newVariant = product.variants.find(v => v.size === selectedVariant.size && v.frame === frame)
    if (newVariant) {
      setSelectedVariant(newVariant)
    }
  }

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square overflow-hidden rounded-lg">
              <Image
                src={product.images[selectedImageIndex]}
                alt={product.title}
                width={600}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 ${
                      selectedImageIndex === index ? 'border-black' : 'border-gray-200'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.title} view ${index + 1}`}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
              <p className="text-lg text-gray-600 mb-4">by {product.artist}</p>
              <div className="text-2xl font-semibold">
                ${selectedVariant.price.toLocaleString()}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-sm font-medium mb-3 uppercase tracking-wide">Size</h3>
              <div className="grid grid-cols-2 gap-2">
                {uniqueSizes.map(size => (
                  <button
                    key={size}
                    onClick={() => handleSizeChange(size)}
                    className={`p-3 text-sm border rounded transition-colors ${
                      selectedVariant.size === size
                        ? 'border-black bg-black text-white'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Frame Selection */}
            <div>
              <h3 className="text-sm font-medium mb-3 uppercase tracking-wide">Frame</h3>
              <div className="grid grid-cols-1 gap-2">
                {availableFrames.map(frame => (
                  <button
                    key={frame}
                    onClick={() => handleFrameChange(frame)}
                    className={`p-3 text-sm border rounded transition-colors text-left ${
                      selectedVariant.frame === frame
                        ? 'border-black bg-black text-white'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {frame}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <button className="w-full bg-black text-white py-4 px-6 uppercase tracking-wide hover:bg-gray-800 transition-colors">
              Add to Cart - ${selectedVariant.price.toLocaleString()}
            </button>

            {/* Product Description */}
            <div className="border-t pt-6">
              <h3 className="text-sm font-medium mb-3 uppercase tracking-wide">Description</h3>
              <div 
                className="text-gray-700 prose prose-sm"
                dangerouslySetInnerHTML={{ 
                  __html: product.description.replace(/<p><\/p>/g, '').replace(/<!---->/g, '') 
                }}
              />
              
              <div className="mt-4 space-y-2 text-sm text-gray-600">
                <p><strong>Category:</strong> {product.category}</p>
                <p><strong>Artist:</strong> {product.artist}</p>
                <p><strong>Current Selection:</strong> {selectedVariant.size} • {selectedVariant.frame}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
