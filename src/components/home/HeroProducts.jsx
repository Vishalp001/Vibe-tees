import { products } from '../../data/products'
import { useNavigate } from 'react-router-dom'

const HeroProducts = () => {
  const trending = [...products].sort((a, b) => b.sold - a.sold).slice(0, 6)
  const navigate = useNavigate()

  return (
    <div className='relative hidden lg:block'>
      <div className='grid grid-cols-2 gap-4'>
        {trending.slice(0, 4).map((p, i) => (
          <div
            key={p.id}
            onClick={() => navigate('product', { productId: p.id })}
            className='rounded-2xl overflow-hidden cursor-pointer card-hover'
            style={{
              aspectRatio: '3/4',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              marginTop: i % 2 === 1 ? '2rem' : '0',
            }}
          >
            <div className='relative w-full h-full bg-[#1C1C26]'>
              <img
                src={p.images[0]}
                alt={p.name}
                className='w-full h-full object-cover'
              />
              <div
                className='absolute inset-0'
                style={{
                  background:
                    'linear-gradient(to top, rgba(15,15,18,0.85) 0%, transparent 60%)',
                }}
              />
              <div className='absolute bottom-3 left-3 right-3'>
                <p className='font-semibold text-xs text-[#F0F0F5] truncate'>
                  {p.name}
                </p>
                <p className='font-bold text-sm text-[#ccff00]'>₹{p.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HeroProducts
