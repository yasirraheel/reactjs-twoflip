'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-center py-2 text-sm font-medium">
        🎉 Free Shipping on Orders Over $29 | Download App Get $10 OFF
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 className="text-2xl md:text-3xl font-bold text-primary-600">
              TwoFlip
            </h1>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 pr-12 border-2 border-gray-300 rounded-full focus:outline-none focus:border-primary-500 transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary-500 text-white px-4 py-1.5 rounded-full hover:bg-primary-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4 md:gap-6">
            <button className="flex flex-col items-center text-gray-700 hover:text-primary-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-xs mt-1 hidden md:block">Account</span>
            </button>

            <button className="relative flex flex-col items-center text-gray-700 hover:text-primary-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-secondary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
              <span className="text-xs mt-1 hidden md:block">Cart</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Categories */}
      <nav className="bg-gray-50 border-t">
        <div className="container mx-auto px-4">
          <ul className="flex gap-6 overflow-x-auto py-3 text-sm font-medium scrollbar-hide">
            <li><Link href="/category/electronics" className="hover:text-primary-600 whitespace-nowrap">Electronics</Link></li>
            <li><Link href="/category/fashion" className="hover:text-primary-600 whitespace-nowrap">Fashion</Link></li>
            <li><Link href="/category/home" className="hover:text-primary-600 whitespace-nowrap">Home & Garden</Link></li>
            <li><Link href="/category/beauty" className="hover:text-primary-600 whitespace-nowrap">Beauty</Link></li>
            <li><Link href="/category/sports" className="hover:text-primary-600 whitespace-nowrap">Sports</Link></li>
            <li><Link href="/category/toys" className="hover:text-primary-600 whitespace-nowrap">Toys & Kids</Link></li>
            <li><Link href="/deals" className="text-secondary-500 hover:text-secondary-600 whitespace-nowrap">🔥 Flash Deals</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
