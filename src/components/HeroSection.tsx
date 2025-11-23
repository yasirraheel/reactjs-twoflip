'use client'

import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 text-white">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="animate-slide-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Shop Smart,<br />Save More
            </h1>
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              Discover amazing deals on millions of products
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg">
                Download App
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-primary-600 transition-all">
                Shop Now
              </button>
            </div>
            <div className="mt-8 flex gap-6 text-sm">
              <div>
                <div className="text-2xl font-bold">$10 OFF</div>
                <div className="opacity-80">First Order</div>
              </div>
              <div className="border-l border-white/30 pl-6">
                <div className="text-2xl font-bold">FREE</div>
                <div className="opacity-80">Shipping $29+</div>
              </div>
              <div className="border-l border-white/30 pl-6">
                <div className="text-2xl font-bold">90 Days</div>
                <div className="opacity-80">Free Returns</div>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Badges */}
          <div className="hidden md:block relative h-80">
            <div className="absolute inset-0 grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center animate-fade-in">
                <div className="text-5xl mb-2">🎁</div>
                <div className="font-bold text-lg">Daily Gifts</div>
                <div className="text-sm opacity-80">Win up to $100</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="text-5xl mb-2">⚡</div>
                <div className="font-bold text-lg">Flash Sale</div>
                <div className="text-sm opacity-80">Up to 90% OFF</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="text-5xl mb-2">🚚</div>
                <div className="font-bold text-lg">Fast Delivery</div>
                <div className="text-sm opacity-80">2-7 Days</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <div className="text-5xl mb-2">💎</div>
                <div className="font-bold text-lg">Quality</div>
                <div className="text-sm opacity-80">Verified Products</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
