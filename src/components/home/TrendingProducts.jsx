import { useNavigate } from 'react-router-dom'
import { products } from '../../data/products'
import ProductCard from '../ProductCard'

const TrendingProducts = () => {
  const navigate = useNavigate()

  const trending = [...products].sort((a, b) => b.sold - a.sold).slice(0, 6)
  return (
    <section className='py-20 max-w-7xl mx-auto px-6'>
      <div className='flex items-end justify-between mb-10'>
        <div>
          <p className='text-xs font-mono text-[#f0f0f5] uppercase tracking-widest mb-2'>
            Most Wanted
          </p>
          <h2 className='font-display text-4xl text-[#F0F0F5]'>
            TRENDING DROPS
          </h2>
        </div>
        <button
          onClick={() => navigate('catalog')}
          className='text-sm font-semibold text-[#f0f0f5] hover:text-[#dadada] transition-colors'
        >
          See all {products.length} →
        </button>
      </div>

      <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4'>
        {trending.map((p) => (
          <ProductCard key={p.id} product={p} compact />
        ))}
      </div>
    </section>
  )
}

export default TrendingProducts
