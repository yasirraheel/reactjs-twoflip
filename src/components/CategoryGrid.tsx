import Link from 'next/link'

export default function CategoryGrid() {
  const categories = [
    { id: 1, name: 'Electronics', icon: '📱', color: 'from-blue-400 to-blue-600', link: '/category/electronics' },
    { id: 2, name: 'Fashion', icon: '👗', color: 'from-pink-400 to-pink-600', link: '/category/fashion' },
    { id: 3, name: 'Home & Garden', icon: '🏠', color: 'from-green-400 to-green-600', link: '/category/home' },
    { id: 4, name: 'Beauty', icon: '💄', color: 'from-purple-400 to-purple-600', link: '/category/beauty' },
    { id: 5, name: 'Sports', icon: '⚽', color: 'from-orange-400 to-orange-600', link: '/category/sports' },
    { id: 6, name: 'Toys', icon: '🎮', color: 'from-red-400 to-red-600', link: '/category/toys' },
    { id: 7, name: 'Books', icon: '📚', color: 'from-indigo-400 to-indigo-600', link: '/category/books' },
    { id: 8, name: 'Automotive', icon: '🚗', color: 'from-gray-400 to-gray-600', link: '/category/automotive' },
  ]

  return (
    <section className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map(category => (
            <Link
              key={category.id}
              href={category.link}
              className="group"
            >
              <div className={`bg-gradient-to-br ${category.color} rounded-xl p-6 text-center hover:scale-105 transform transition-all duration-200 shadow-md hover:shadow-xl cursor-pointer`}>
                <div className="text-4xl mb-2">{category.icon}</div>
                <div className="text-white font-semibold text-sm">{category.name}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
