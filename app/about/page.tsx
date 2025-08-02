import Header from '@/components/common/Header'
import Footer from '@/components/common/Footer'
import AnnouncementBar from '@/components/common/AnnouncementBar'
import Image from 'next/image'

export default function AboutPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="page-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* About Text */}
          <div>
            <h1 className="text-3xl font-bold mb-6">About Untitled Art</h1>
            <div className="space-y-4 text-gray-700">
              <p>
                Founded in 2020, Untitled Art Gallery has become a premier destination for 
                contemporary art enthusiasts and collectors. We are currently featuring an 
                exclusive collection by acclaimed artist Claes Lundin.
              </p>
              <p>
                Claes Lundin&apos;s work spans multiple series including the geometric precision 
                of the Geo series, the expressive abstractions of the Zulu collection, the 
                organic forms of the Outside series, and the contemporary explorations of 
                the Ubuntu series.
              </p>
              <p>
                Each piece is available in multiple sizes and framing options, making 
                contemporary art accessible to collectors at every level. Our prints 
                maintain the highest quality standards, preserving the integrity of 
                Lundin&apos;s original vision.
              </p>
            </div>
            
            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-4">About Claes Lundin</h2>
              <p className="text-gray-700">
                Claes Lundin is a contemporary artist whose work explores the boundaries 
                between geometric abstraction and organic expression. His series represent 
                different aspects of contemporary visual culture, from mathematical precision 
                to cultural exploration.
              </p>
            </div>
          </div>

          {/* Gallery Image */}
          <div>
            <Image
              src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=800&fit=crop"
              alt="Gallery interior"
              width={600}
              height={800}
              className="rounded-lg shadow w-full h-auto"
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
