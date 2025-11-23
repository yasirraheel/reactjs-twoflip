import HeroSection from '@/components/HeroSection'
import FlashDeals from '@/components/FlashDeals'
import CategoryGrid from '@/components/CategoryGrid'
import FeaturedProducts from '@/components/FeaturedProducts'
import PromoBanner from '@/components/PromoBanner'

export default function Home() {
  return (
    <div className="bg-gray-50">
      <HeroSection />
      <FlashDeals />
      <CategoryGrid />
      <PromoBanner />
      <FeaturedProducts />
    </div>
  )
}
