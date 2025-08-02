'use client'

import { useState } from 'react'
import Header from '@/components/common/Header'
import Footer from '@/components/common/Footer'
import AnnouncementBar from '@/components/common/AnnouncementBar'
import ProductCard from '@/components/ui/ProductCard'
import { getAllProducts, getCategories, getProductsByCategory } from '@/lib/products'

export default function CollectionsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const categories = getCategories()
  const products = getProductsByCategory(selectedCategory)

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="page-container">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">Our Collections</h1>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Explore our carefully curated collections featuring works by Claes Lundin 
            across various series and styles.
          </p>
        </div>
        
        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-sm rounded transition-colors ${
                selectedCategory === category
                  ? 'bg-black text-white'
                  : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        
        {/* Products Grid */}
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No products found in this category.</p>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
