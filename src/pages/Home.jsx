import MarqueeBanner from '../components/MarqueeBanner'
import CategoryGrid from '../components/CategoryGrid'
import HeroSection from '../components/home/HeroSection'
import QuickFilter from '../components/QuickFilter'
import TrendingProducts from '../components/home/TrendingProducts'

const Home = () => {
  return (
    <div>
      {/* HERO */}
      <HeroSection />

      {/* MARQUEE BANNER */}
      <MarqueeBanner />

      {/* CATEGORY GRID */}
      <CategoryGrid />

      {/* QUICK FILTER TAGS */}
      <QuickFilter />

      {/* TRENDING DROPS */}
      <TrendingProducts />
    </div>
  )
}

export default Home
