import Link from 'next/link'
import Header from '@/components/common/Header'
import Footer from '@/components/common/Footer'
import AnnouncementBar from '@/components/common/AnnouncementBar'

export default function NotFound() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="page-container">
        <div className="text-center py-16">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">
            The product you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="space-x-4">
            <Link
              href="/collections"
              className="bg-black text-white px-6 py-3 uppercase tracking-wide hover:bg-gray-800 transition-colors"
            >
              Browse Collections
            </Link>
            <Link
              href="/"
              className="border border-gray-200 px-6 py-3 uppercase tracking-wide hover:bg-gray-50 transition-colors"
            >
              Go Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
