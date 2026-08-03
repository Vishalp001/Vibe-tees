import { useNavigate } from 'react-router-dom'
import { categories, products } from '../data/products'

const CategoryGrid = () => {
  const navigate = useNavigate()

  return (
    <section className='py-20 max-w-7xl mx-auto px-6'>
      <div className='flex items-end justify-between mb-10'>
        <div>
          <p className='text-xs font-mono text-[#ccff00] uppercase tracking-widest mb-2'>
            Shop by Universe
          </p>
          <h2 className='font-display text-4xl text-[#F0F0F5]'>
            PICK YOUR VIBE
          </h2>
        </div>
        <button
          onClick={() => navigate('catalog')}
          className='text-sm text-[#888899] hover:text-[#F0F0F5] transition-colors'
        >
          View all →
        </button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        {categories.map((cat, i) => {
          const catProducts = products.filter((p) => p.category === cat.id)
          const colors = ['#ccff00', '#7C3AED', '#00F0FF']
          const color = colors[i]
          return (
            <button
              key={cat.id}
              onClick={() => navigate('catalog', { category: cat.id })}
              className='relative rounded-2xl overflow-hidden group card-hover text-left'
              style={{ aspectRatio: '4/3' }}
            >
              <div className='absolute inset-0 bg-[#1C1C26]'>
                {catProducts[0] && (
                  <img
                    src={catProducts[0].images[0]}
                    alt={cat.label}
                    className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60'
                  />
                )}
              </div>
              <div
                className='absolute inset-0'
                style={{
                  background: `linear-gradient(135deg, rgba(15,15,18,0.85) 0%, rgba(15,15,18,0.5) 100%)`,
                }}
              />
              <div className='absolute inset-0 p-8 flex flex-col justify-between'>
                <span className='text-4xl'>{cat.icon}</span>
                <div>
                  <p className='font-display text-3xl text-[#F0F0F5] mb-1'>
                    {cat.label.toUpperCase()}
                  </p>
                  <p className='text-sm mb-3' style={{ color: color }}>
                    {cat.desc}
                  </p>
                  <span
                    className='inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl transition-all group-hover:gap-3'
                    style={{
                      background: `${color}20`,
                      color,
                      border: `1px solid ${color}40`,
                    }}
                  >
                    {cat.count} Designs →
                  </span>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default CategoryGrid
