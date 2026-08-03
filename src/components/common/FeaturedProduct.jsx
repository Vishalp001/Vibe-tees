import { useNavigate } from 'react-router-dom'
import { products } from '../../data/products'

const FeaturedProduct = () => {
  const navigate = useNavigate()

  return (
    <section
      className='py-16'
      style={{
        background: 'rgba(124,58,237,0.06)',
        borderTop: '1px solid rgba(124,58,237,0.15)',
        borderBottom: '1px solid rgba(124,58,237,0.15)',
      }}
    >
      <div className='max-w-7xl mx-auto px-6'>
        <div className='grid md:grid-cols-2 gap-12 items-center'>
          <div className='relative'>
            <div
              className='rounded-2xl overflow-hidden'
              style={{ aspectRatio: '4/3', background: '#1C1C26' }}
            >
              <img
                src={products[6].images[0]}
                alt='Featured'
                className='w-full h-full object-cover'
              />
              <div
                className='absolute inset-0'
                style={{
                  background:
                    'linear-gradient(to right, rgba(15,15,18,0.5) 0%, transparent 60%)',
                }}
              />
            </div>
            <div
              className='absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl overflow-hidden border-2 border-[#ccff00]/30'
              style={{ background: '#1C1C26' }}
            >
              <img
                src={products[6].images[1]}
                alt='Detail'
                className='w-full h-full object-cover'
              />
            </div>
          </div>
          <div>
            <span className='badge-cyan text-xs font-mono font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider'>
              ✦ Staff Pick
            </span>
            <h2 className='font-display text-4xl text-[#F0F0F5] mt-4 mb-2'>
              {products[6].name.toUpperCase()}
            </h2>
            <p className='text-[#888899] text-sm mb-4'>
              {products[6].movie} · {products[6].actor}
            </p>
            <blockquote className='text-[#ccff00] font-display text-2xl mb-6 text-glow-neon leading-tight'>
              "{products[6].fullQuote}"
            </blockquote>
            <p className='text-[#888899] text-sm mb-6'>
              {products[6].fabric} · {products[6].fit} Fit
            </p>
            <div className='flex items-center gap-4 mb-6'>
              <span className='font-bold text-2xl text-[#F0F0F5]'>
                ₹{products[6].price}
              </span>
              <span className='text-[#555566] line-through'>
                ₹{products[6].originalPrice}
              </span>
              <span className='badge-neon text-xs font-bold px-2.5 py-1 rounded-lg'>
                {products[6].discount}% OFF
              </span>
            </div>
            <div className='flex gap-4'>
              <button
                onClick={() =>
                  navigate('product', { productId: products[6].id })
                }
                className='px-8 py-3.5 font-bold text-[#0F0F12] bg-[#ccff00] rounded-xl hover:bg-[#d4ff33] glow-neon-sm transition-all'
              >
                View Details
              </button>
              <button
                onClick={() => navigate('catalog')}
                className='px-6 py-3.5 font-semibold text-[#F0F0F5] rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all'
              >
                More Tees
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProduct
