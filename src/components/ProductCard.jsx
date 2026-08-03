import { useState } from 'react'
import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product, compact = false }) {
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useAuth()
  const navigate = useNavigate()

  const [hovered, setHovered] = useState(false)
  const [quickSize, setQuickSize] = useState(null)
  const [addedPulse, setAddedPulse] = useState(false)
  const wishlisted = isWishlisted(product.id)

  const handleQuickAdd = (e) => {
    e.stopPropagation()
    const size = quickSize || product.sizes[2] || product.sizes[0]
    addItem(product, size)
    setAddedPulse(true)
    setTimeout(() => setAddedPulse(false), 1200)
  }

  const badgeClass =
    {
      neon: 'badge-neon',
      purple: 'badge-purple',
      cyan: 'badge-cyan',
    }[product.badgeType] || 'badge-neon'

  return (
    <div
      className='relative group rounded-2xl overflow-hidden card-hover cursor-pointer'
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate('product', { productId: product.id })}
    >
      {/* Image area */}
      <div
        className='relative overflow-hidden bg-[#1C1C26]'
        style={{ aspectRatio: '3/4' }}
      >
        {/* Front image */}
        <img
          src={product.images[0]}
          alt={product.name}
          className='absolute inset-0 w-full h-full object-cover transition-all duration-700'
          style={{
            opacity: hovered ? 0 : 1,
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
          }}
        />
        {/* Back/hover image */}
        <img
          src={product.images[1] || product.images[0]}
          alt={`${product.name} back`}
          className='absolute inset-0 w-full h-full object-cover transition-all duration-700'
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'scale(1)' : 'scale(1.05)',
          }}
        />

        {/* Gradient overlay */}
        <div
          className='absolute inset-0 transition-opacity duration-300'
          style={{
            background:
              'linear-gradient(to top, rgba(15,15,18,0.9) 0%, rgba(15,15,18,0.2) 40%, transparent 70%)',
            opacity: hovered ? 1 : 0.6,
          }}
        />

        {/* Top badges */}
        <div className='absolute top-3 left-3 right-3 flex items-start justify-between'>
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-lg font-mono uppercase tracking-wide ${badgeClass}`}
          >
            {product.badge}
          </span>
          {product.discount > 0 && (
            <span className='text-xs font-bold px-2.5 py-1 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30'>
              -{product.discount}%
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            toggleWishlist(product.id)
          }}
          className='absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-xl transition-all duration-200'
          style={{
            background: wishlisted
              ? 'rgba(124,58,237,0.3)'
              : 'rgba(255,255,255,0.05)',
            border: wishlisted
              ? '1px solid rgba(124,58,237,0.5)'
              : '1px solid rgba(255,255,255,0.1)',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(-4px)',
          }}
        >
          <svg
            width='14'
            height='14'
            viewBox='0 0 24 24'
            fill={wishlisted ? '#a78bfa' : 'none'}
            stroke={wishlisted ? '#a78bfa' : '#F0F0F5'}
            strokeWidth='2'
          >
            <path d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' />
          </svg>
        </button>

        {/* Quote preview on hover */}
        <div
          className='absolute bottom-16 left-3 right-3 transition-all duration-300'
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(8px)',
          }}
        >
          <p className='text-xs text-[#ccff00]/80 font-mono italic leading-relaxed line-clamp-2'>
            "{product.shortQuote}"
          </p>
        </div>

        {/* Quick Add */}
        {!compact && (
          <div
            className='absolute bottom-3 left-3 right-3 transition-all duration-300'
            style={{
              opacity: hovered ? 1 : 0,
              transform: hovered ? 'translateY(0)' : 'translateY(12px)',
            }}
          >
            <button
              onClick={handleQuickAdd}
              className={`w-full py-2.5 text-xs font-bold text-[#0F0F12] rounded-xl transition-all ${addedPulse ? 'bg-[#00F0FF] glow-cyan scale-95' : 'bg-[#ccff00] hover:bg-[#d4ff33] glow-neon-sm'}`}
            >
              {addedPulse ? '✓ Added to Bag!' : '+ Quick Add to Bag'}
            </button>
          </div>
        )}
      </div>

      {/* Info */}
      <div className='p-4'>
        <div className='flex items-start justify-between gap-2'>
          <div className='min-w-0'>
            <p className='font-semibold text-sm text-[#F0F0F5] truncate'>
              {product.name}
            </p>
            <p className='text-xs text-[#888899] mt-0.5 truncate'>
              {product.movie} · {product.actor}
            </p>
          </div>
          <div className='flex items-center gap-1 flex-shrink-0'>
            <span className='text-[#ccff00] text-xs'>★</span>
            <span className='text-xs text-[#888899]'>{product.rating}</span>
          </div>
        </div>

        {!compact && (
          <p className='text-xs text-[#555566] mt-2 line-clamp-2 italic'>
            "{product.shortQuote}"
          </p>
        )}

        <div className='flex items-center justify-between mt-3'>
          <div className='flex items-baseline gap-2'>
            <span className='font-bold text-[#F0F0F5]'>
              ₹{product.price.toLocaleString()}
            </span>
            <span className='text-xs text-[#555566] line-through'>
              ₹{product.originalPrice.toLocaleString()}
            </span>
          </div>
          <span className='text-xs text-[#888899]'>
            {(product.sold / 1000).toFixed(1)}k sold
          </span>
        </div>

        {/* Size pills */}
        {!compact && (
          <div className='flex gap-1 mt-3 flex-wrap'>
            {product.sizes.slice(0, 5).map((size) => (
              <button
                key={size}
                onClick={(e) => {
                  e.stopPropagation()
                  setQuickSize(size)
                }}
                className='px-2 py-0.5 text-xs rounded-md transition-all'
                style={{
                  background:
                    quickSize === size ? '#ccff00' : 'rgba(255,255,255,0.05)',
                  color: quickSize === size ? '#0F0F12' : '#888899',
                  border:
                    quickSize === size
                      ? '1px solid #ccff00'
                      : '1px solid rgba(255,255,255,0.08)',
                  fontWeight: quickSize === size ? 700 : 400,
                }}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
