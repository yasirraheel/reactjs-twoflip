export default function PromoBanner() {
  return (
    <section className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-white">
          <div className="flex items-center gap-4">
            <div className="text-6xl animate-bounce">🎉</div>
            <div>
              <h3 className="text-3xl font-bold mb-2">Special Promotion!</h3>
              <p className="text-lg opacity-90">Get up to 70% OFF on selected items</p>
            </div>
          </div>
          <button className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg">
            Shop Deals Now
          </button>
        </div>
      </div>
    </section>
  )
}
