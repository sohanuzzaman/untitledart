'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Bars3Icon, XMarkIcon, MagnifyingGlassIcon, ShoppingBagIcon } from '@heroicons/react/24/outline'

interface HeaderProps {}

const Header: React.FC<HeaderProps> = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)

  const toggleMenu = (): void => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="header-style bg-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center w-full">
        {/* Mobile menu button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <XMarkIcon className="h-5 w-5" />
          ) : (
            <Bars3Icon className="h-5 w-5" />
          )}
        </button>

        {/* Logo */}
        <div className="flex-1 md:flex-none text-center md:text-left">
          <Link href="/" className="flex items-center justify-center md:justify-start">
            <Image
              src="/Untitled-art-logo.png"
              alt="Untitled Art Gallery"
              width={120}
              height={40}
              className="h-8 w-auto"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <Link href="/" className="text-sm text-gray-600 hover:underline">
            HOME
          </Link>
          <Link href="/collections" className="text-sm text-gray-600 hover:underline">
            COLLECTIONS
          </Link>
          <Link href="/about" className="text-sm text-gray-600 hover:underline">
            ABOUT
          </Link>
          <Link href="/contact" className="text-sm text-gray-600 hover:underline">
            CONTACT
          </Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-4">
          <button aria-label="Search" className="hidden md:block">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-600" />
          </button>
          <button aria-label="Shopping bag" className="relative">
            <ShoppingBagIcon className="h-5 w-5 text-gray-600" />
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              0
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <nav className="flex flex-col space-y-4 p-4">
            <Link href="/" className="text-sm text-gray-600 hover:underline">
              HOME
            </Link>
            <Link href="/collections" className="text-sm text-gray-600 hover:underline">
              COLLECTIONS
            </Link>
            <Link href="/about" className="text-sm text-gray-600 hover:underline">
              ABOUT
            </Link>
            <Link href="/contact" className="text-sm text-gray-600 hover:underline">
              CONTACT
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
