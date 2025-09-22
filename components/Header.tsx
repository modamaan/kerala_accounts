'use client'

import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="nav-brand">
            <h1 className="text-2xl font-bold text-kerala-green">Kerala Food & Home Stuff</h1>
            <p className="text-sm text-gray-600">Your Premium Supermarket</p>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link href="#home" className="text-gray-700 hover:text-kerala-green transition-colors">
              Home
            </Link>
            <Link href="#instagram" className="text-gray-700 hover:text-kerala-green transition-colors">
              Instagram
            </Link>
            <Link href="#whatsapp" className="text-gray-700 hover:text-kerala-green transition-colors">
              WhatsApp
            </Link>
            <Link href="#website" className="text-gray-700 hover:text-kerala-green transition-colors">
              Website
            </Link>
          </div>
          <div className="md:hidden">
            <button className="text-gray-700">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}
