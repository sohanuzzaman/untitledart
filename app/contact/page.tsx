import Header from '@/components/common/Header'
import Footer from '@/components/common/Footer'
import AnnouncementBar from '@/components/common/AnnouncementBar'

export default function ContactPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="page-container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
            <p className="text-gray-600 text-lg">
              Get in touch with our team for inquiries about artworks, exhibitions, or partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-xl font-semibold mb-6">Send us a message</h2>
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full border border-gray-200 px-3 py-2 focus:outline-none focus:border-gray-400"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full border border-gray-200 px-3 py-2 focus:outline-none focus:border-gray-400"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full border border-gray-200 px-3 py-2 focus:outline-none focus:border-gray-400"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className="w-full border border-gray-200 px-3 py-2 focus:outline-none focus:border-gray-400"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-black text-white py-3 px-6 uppercase tracking-wide hover:bg-gray-800 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-xl font-semibold mb-6">Gallery Information</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">Address</h3>
                  <p className="text-gray-600">
                    123 Art District<br/>
                    New York, NY 10001<br/>
                    United States
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Hours</h3>
                  <p className="text-gray-600">
                    Tuesday - Saturday: 10:00 AM - 6:00 PM<br/>
                    Sunday: 12:00 PM - 5:00 PM<br/>
                    Monday: Closed
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Contact</h3>
                  <p className="text-gray-600">
                    Phone: (555) 123-4567<br/>
                    Email: info@untitledart.gallery
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Press Inquiries</h3>
                  <p className="text-gray-600">
                    Email: press@untitledart.gallery
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
