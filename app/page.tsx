'use client'

import Header from '@/components/common/Header'
import Footer from '@/components/common/Footer'
import AnnouncementBar from '@/components/common/AnnouncementBar'
import ProductGrid from '@/components/ui/ProductGrid'
import Link from 'next/link'

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        {/* Hero Section with Background Video */}
        <section className="hero-section">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="hero-video"
          >
            <source src="/header-bg.webm" type="video/webm" />
          </video>
          
          {/* Dark overlay for better text readability */}
          <div className="hero-overlay"></div>
          
          {/* Hero Content */}
          <div className="hero-content">
            <div className="hero-text-content">
              <p className="hero-subtitle">
                I thrive in the undefined, where boundaries dissolve, and creativity reigns supreme
              </p>
              <h1 className="hero-title">
                Untitled Art
              </h1>
              <Link
                href="/collections"
                className="hero-button"
              >
                My Art Prints
              </Link>
            </div>
          </div>

          {/* Scroll Indicator */}
          <button 
            onClick={() => {
              const nextSection = document.querySelector('.info-section');
              nextSection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="scroll-indicator"
            aria-label="Scroll to next section"
          >
            <div className="scroll-arrow">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
            <p className="scroll-text">Scroll to explore</p>
          </button>
        </section>

        {/* Info Section */}
        <section className="page-container info-section">
          <div className="info-grid">
            <div className="info-item">
              <div className="info-icon">
                <svg className="w-8 h-8 mx-auto mb-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="info-title">30 Days Full Refund</h3>
              <p className="info-description">If the artwork doesn&apos;t meet your expectations.</p>
            </div>
            
            <div className="info-item">
              <div className="info-icon">
                <svg className="w-8 h-8 mx-auto mb-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="info-title">Questions or wishes?</h3>
              <p className="info-description">
                <Link href="/contact" className="hover:underline">
                  Contact me here.
                </Link>
              </p>
            </div>
            
            <div className="info-item">
              <div className="info-icon">
                <svg className="w-8 h-8 mx-auto mb-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="info-title">Worldwide Shipping</h3>
              <p className="info-description">I have my art in more than +30 countries.</p>
            </div>
          </div>
        </section>

        {/* Featured Artworks Section */}
        <section className="page-container featured-section">
          <div className="featured-header">
            <div>
              <h2 className="featured-title">Featured Collection</h2>
              <p className="featured-description">
                Discover extraordinary works from our curated selection by Claes Lundin
              </p>
            </div>
            <Link
              href="/collections"
              className="see-all-link"
            >
              See All
            </Link>
          </div>
          
          <ProductGrid />
        </section>
      </main>
      <Footer />
    </>
  )
}
