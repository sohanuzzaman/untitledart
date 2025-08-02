interface FooterProps {}

const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="footer-style">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="font-semibold mb-4">ABOUT</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Untitled Art Gallery showcases contemporary works from emerging and established artists worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">QUICK LINKS</h3>
            <ul className="space-y-2">
              <li>
                <a href="/collections" className="text-gray-600 hover:underline text-sm">
                  Collections
                </a>
              </li>
              <li>
                <a href="/artists" className="text-gray-600 hover:underline text-sm">
                  Artists
                </a>
              </li>
              <li>
                <a href="/exhibitions" className="text-gray-600 hover:underline text-sm">
                  Exhibitions
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-600 hover:underline text-sm">
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold mb-4">CUSTOMER SERVICE</h3>
            <ul className="space-y-2">
              <li>
                <a href="/contact" className="text-gray-600 hover:underline text-sm">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/shipping" className="text-gray-600 hover:underline text-sm">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="/returns" className="text-gray-600 hover:underline text-sm">
                  Returns
                </a>
              </li>
              <li>
                <a href="/faq" className="text-gray-600 hover:underline text-sm">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4">NEWSLETTER</h3>
            <p className="text-gray-600 text-sm mb-4">
              Subscribe to get updates on new exhibitions and artist features.
            </p>
            <form className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Your email"
                className="border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-gray-400"
              />
              <button
                type="submit"
                className="bg-black text-white px-4 py-2 text-sm uppercase tracking-wide hover:bg-gray-800 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-xs">
            © 2025 Untitled Art Gallery. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
