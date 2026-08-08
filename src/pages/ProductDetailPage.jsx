import { useState } from 'react'
import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import { useNavigate, useParams } from 'react-router-dom'

const sizeChartData = [
  { size: 'S', chest: '36"', length: '27"', shoulder: '17"' },
  { size: 'M', chest: '38"', length: '28"', shoulder: '18"' },
  { size: 'L', chest: '40"', length: '29"', shoulder: '19"' },
  { size: 'XL', chest: '42"', length: '30"', shoulder: '20"' },
  { size: 'XXL', chest: '44"', length: '31"', shoulder: '21"' },
  { size: 'Oversized', chest: '48"', length: '32"', shoulder: '23"' },
]

export default function ProductDetailPage() {
  const navigate = useNavigate()
  const path = useParams()
  console.log(path.id, 'path')
  const productId = Number(path.id)
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useAuth()

  const product = products.find((p) => p.id === productId) || products[0]
  const wishlisted = isWishlisted(product.id)
  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.type === product.type),
    )
    .slice(0, 4)

  const [activeImage, setActiveImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [showSizeChart, setShowSizeChart] = useState(false)
  const [addedPulse, setAddedPulse] = useState(false)
  const [activeTab, setActiveTab] = useState('details')

  const badgeClass =
    { neon: 'badge-neon', purple: 'badge-purple', cyan: 'badge-cyan' }[
      product.badgeType
    ] || 'badge-neon'

  const handleAddToCart = () => {
    if (!selectedSize) {
      document
        .getElementById('size-selector')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    addItem(product, selectedSize, quantity)
    setAddedPulse(true)
    setTimeout(() => setAddedPulse(false), 2000)
  }

  const handleBuyNow = () => {
    if (!selectedSize) return
    addItem(product, selectedSize, quantity)
    navigate('checkout')
  }

  return (
    <div className='min-h-screen'>
      {/* Breadcrumb */}
      <div className='py-4 px-6 max-w-7xl mx-auto'>
        <div className='flex items-center gap-2 text-xs text-[#555566] font-mono'>
          <button
            onClick={() => navigate('home')}
            className='hover:text-[#F0F0F5] transition-colors'
          >
            Home
          </button>
          <span>›</span>
          <button
            onClick={() => navigate('catalog')}
            className='hover:text-[#F0F0F5] transition-colors'
          >
            All Tees
          </button>
          <span>›</span>
          <span className='text-[#888899]'>{product.name}</span>
        </div>
      </div>

      <div className='max-w-7xl mx-auto px-6 pb-20'>
        <div className='grid lg:grid-cols-2 gap-12'>
          {/* IMAGE GALLERY */}
          <div className='space-y-4'>
            {/* Main image */}
            <div
              className='relative rounded-2xl overflow-hidden bg-[#1C1C26]'
              style={{ aspectRatio: '4/5' }}
            >
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className='w-full h-full object-cover transition-all duration-500'
              />
              {/* Prev/Next */}
              <button
                onClick={() =>
                  setActiveImage(
                    (i) =>
                      (i - 1 + product.images.length) % product.images.length,
                  )
                }
                className='absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-xl flex items-center justify-center text-[#F0F0F5] hover:bg-white/10 transition-all'
              >
                ‹
              </button>
              <button
                onClick={() =>
                  setActiveImage((i) => (i + 1) % product.images.length)
                }
                className='absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-xl flex items-center justify-center text-[#F0F0F5] hover:bg-white/10 transition-all'
              >
                ›
              </button>
              {/* Image label */}
              <div className='absolute bottom-4 left-4'>
                <span className='font-mono text-xs text-[#888899] bg-black/40 px-2 py-1 rounded-lg'>
                  {[
                    'Front Print',
                    'Back Print',
                    'Close-up Detail',
                    'Model View',
                  ][activeImage] || `View ${activeImage + 1}`}
                </span>
              </div>
            </div>

            {/* Thumbnails */}
            <div className='grid grid-cols-4 gap-3'>
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className='rounded-xl overflow-hidden transition-all'
                  style={{
                    aspectRatio: '1',
                    border:
                      i === activeImage
                        ? '2px solid #CCFF00'
                        : '2px solid transparent',
                    opacity: i === activeImage ? 1 : 0.6,
                    background: '#1C1C26',
                  }}
                >
                  <img
                    src={img}
                    alt=''
                    className='w-full h-full object-cover'
                  />
                </button>
              ))}
            </div>
          </div>

          {/* PRODUCT INFO */}
          <div className='lg:sticky lg:top-24 lg:self-start'>
            {/* Badge */}
            <span
              className={`text-xs font-bold px-3 py-1.5 rounded-lg font-mono uppercase tracking-wide ${badgeClass}`}
            >
              {product.badge}
            </span>

            <h1 className='font-display text-4xl text-[#F0F0F5] mt-4 mb-1'>
              {product.name.toUpperCase()}
            </h1>
            <p className='text-[#888899] text-sm mb-4'>
              {product.movie} · {product.year} · {product.actor}
            </p>

            {/* Quote highlight */}
            <blockquote
              className='px-5 py-4 rounded-xl mb-6 font-display text-xl leading-snug'
              style={{
                background: 'rgba(204,255,0,0.06)',
                border: '1px solid rgba(204,255,0,0.15)',
              }}
            >
              <span className='text-[#CCFF00] text-glow-neon'>
                "{product.fullQuote}"
              </span>
            </blockquote>

            {/* Rating */}
            <div className='flex items-center gap-4 mb-6'>
              <div className='flex items-center gap-1.5'>
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    style={{
                      color:
                        i < Math.floor(product.rating) ? '#CCFF00' : '#333340',
                      fontSize: '14px',
                    }}
                  >
                    ★
                  </span>
                ))}
                <span className='text-sm font-bold text-[#F0F0F5] ml-1'>
                  {product.rating}
                </span>
              </div>
              <span className='text-sm text-[#555566]'>
                ({product.reviews.toLocaleString()} reviews)
              </span>
              <span className='text-sm text-[#555566]'>
                {(product.sold / 1000).toFixed(1)}k sold
              </span>
            </div>

            {/* Price */}
            <div className='flex items-center gap-4 mb-8'>
              <span className='font-display text-4xl text-[#F0F0F5]'>
                ₹{product.price.toLocaleString()}
              </span>
              <span className='text-[#555566] line-through text-lg'>
                ₹{product.originalPrice.toLocaleString()}
              </span>
              <span className='badge-neon text-sm font-bold px-3 py-1.5 rounded-lg'>
                {product.discount}% OFF
              </span>
            </div>

            {/* Size selector */}
            <div id='size-selector' className='mb-6'>
              <div className='flex items-center justify-between mb-3'>
                <label className='text-xs font-mono text-[#888899] uppercase tracking-widest'>
                  Select Size
                </label>
                <button
                  onClick={() => setShowSizeChart(true)}
                  className='text-xs text-[#7C3AED] hover:text-[#a78bfa] transition-colors font-medium'
                >
                  Size Chart & Fit Guide →
                </button>
              </div>
              <div className='flex flex-wrap gap-2'>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className='px-4 py-2.5 text-sm rounded-xl font-semibold transition-all'
                    style={{
                      background:
                        selectedSize === size
                          ? '#CCFF00'
                          : 'rgba(255,255,255,0.05)',
                      color: selectedSize === size ? '#0F0F12' : '#888899',
                      border:
                        selectedSize === size
                          ? '2px solid #CCFF00'
                          : '2px solid rgba(255,255,255,0.08)',
                      boxShadow:
                        selectedSize === size
                          ? '0 0 12px rgba(204,255,0,0.3)'
                          : 'none',
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {!selectedSize && (
                <p className='text-xs text-[#555566] mt-2'>
                  Please select a size to add to cart
                </p>
              )}
            </div>

            {/* Quantity */}
            <div className='flex items-center gap-4 mb-6'>
              <label className='text-xs font-mono text-[#888899] uppercase tracking-widest'>
                Qty
              </label>
              <div className='flex items-center gap-2 bg-white/5 rounded-xl border border-white/10'>
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className='w-10 h-10 flex items-center justify-center text-[#888899] hover:text-[#F0F0F5] transition-colors text-lg'
                >
                  −
                </button>
                <span className='w-8 text-center font-bold text-[#F0F0F5]'>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className='w-10 h-10 flex items-center justify-center text-[#888899] hover:text-[#F0F0F5] transition-colors text-lg'
                >
                  +
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className='flex gap-3 mb-4'>
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 font-bold rounded-xl transition-all ${addedPulse ? 'bg-[#00F0FF] text-[#0F0F12] glow-cyan' : selectedSize ? 'bg-[#CCFF00] text-[#0F0F12] hover:bg-[#d4ff33] glow-neon-sm' : 'bg-white/10 text-[#555566] cursor-not-allowed'}`}
              >
                {addedPulse ? '✓ Added to Bag!' : '+ Add to Bag'}
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className='w-14 flex items-center justify-center rounded-xl border transition-all'
                style={{
                  background: wishlisted
                    ? 'rgba(124,58,237,0.2)'
                    : 'rgba(255,255,255,0.04)',
                  borderColor: wishlisted
                    ? 'rgba(124,58,237,0.5)'
                    : 'rgba(255,255,255,0.1)',
                }}
              >
                <svg
                  width='18'
                  height='18'
                  viewBox='0 0 24 24'
                  fill={wishlisted ? '#a78bfa' : 'none'}
                  stroke={wishlisted ? '#a78bfa' : '#888899'}
                  strokeWidth='2'
                >
                  <path d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' />
                </svg>
              </button>
            </div>
            <button
              onClick={handleBuyNow}
              className='w-full py-4 font-bold text-[#CCFF00] rounded-xl border border-[#CCFF00]/30 hover:bg-[#CCFF00]/10 transition-all'
            >
              Buy Now — ₹{(product.price * quantity).toLocaleString()}
            </button>

            {/* Trust badges */}
            <div
              className='flex items-center justify-around mt-6 py-4 rounded-xl'
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              {[
                ['🚀', '3-5 Day Delivery'],
                ['↩️', '15-Day Returns'],
                ['🔒', 'Secure Payment'],
              ].map(([icon, label]) => (
                <div key={label} className='flex flex-col items-center gap-1'>
                  <span className='text-lg'>{icon}</span>
                  <span className='text-xs text-[#555566]'>{label}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className='mt-8'>
              <div
                className='flex border-b'
                style={{ borderColor: 'rgba(255,255,255,0.08)' }}
              >
                {['details', 'fabric', 'reviews'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className='px-4 py-3 text-sm font-medium capitalize transition-all'
                    style={{
                      color: activeTab === tab ? '#CCFF00' : '#888899',
                      borderBottom:
                        activeTab === tab
                          ? '2px solid #CCFF00'
                          : '2px solid transparent',
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className='py-4 text-sm text-[#888899] leading-relaxed'>
                {activeTab === 'details' && (
                  <div className='space-y-2'>
                    <div className='flex justify-between'>
                      <span>Fit</span>
                      <span className='text-[#F0F0F5]'>{product.fit}</span>
                    </div>
                    <div className='flex justify-between'>
                      <span>Fabric</span>
                      <span className='text-[#F0F0F5]'>{product.fabric}</span>
                    </div>
                    <div className='flex justify-between'>
                      <span>Movie</span>
                      <span className='text-[#F0F0F5]'>
                        {product.movie} ({product.year})
                      </span>
                    </div>
                    <div className='flex justify-between'>
                      <span>Category</span>
                      <span className='text-[#F0F0F5] capitalize'>
                        {product.category}
                      </span>
                    </div>
                  </div>
                )}
                {activeTab === 'fabric' && (
                  <div className='space-y-2'>
                    <p className='text-[#F0F0F5]'>{product.fabric}</p>
                    <p>Care: {product.care}</p>
                    <p>
                      Print technique: High-definition DTG (Direct to Garment)
                      printing, vibrant & wash-resistant.
                    </p>
                    <p>Collar: Ribbed crew neck, reinforced stitching</p>
                  </div>
                )}
                {activeTab === 'reviews' && (
                  <div className='space-y-4'>
                    {[
                      {
                        name: 'Rahul S.',
                        rating: 5,
                        text: 'Quality is top-notch! The print is super crisp and the fabric feels premium.',
                        date: 'Nov 2024',
                      },
                      {
                        name: 'Priya M.',
                        rating: 5,
                        text: 'Got it as a gift for my boyfriend, he absolutely loved it. Great quality!',
                        date: 'Oct 2024',
                      },
                      {
                        name: 'Karan V.',
                        rating: 4,
                        text: 'Nice tee, colours are vibrant. Fits perfectly in L. Would buy again!',
                        date: 'Oct 2024',
                      },
                    ].map((rev, i) => (
                      <div
                        key={i}
                        className='p-4 rounded-xl'
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(255,255,255,0.06)',
                        }}
                      >
                        <div className='flex items-center justify-between mb-2'>
                          <div className='flex items-center gap-2'>
                            <div className='w-7 h-7 rounded-full bg-[#7C3AED]/30 flex items-center justify-center text-xs font-bold text-[#a78bfa]'>
                              {rev.name[0]}
                            </div>
                            <span className='font-semibold text-[#F0F0F5] text-sm'>
                              {rev.name}
                            </span>
                          </div>
                          <div className='flex items-center gap-1'>
                            {[...Array(rev.rating)].map((_, j) => (
                              <span key={j} className='text-[#CCFF00] text-xs'>
                                ★
                              </span>
                            ))}
                            <span className='text-xs text-[#555566] ml-1'>
                              {rev.date}
                            </span>
                          </div>
                        </div>
                        <p className='text-sm'>{rev.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        <div className='mt-20'>
          <div className='flex items-end justify-between mb-8'>
            <div>
              <p className='text-xs font-mono text-[#CCFF00] uppercase tracking-widest mb-2'>
                You May Also Like
              </p>
              <h2 className='font-display text-3xl text-[#F0F0F5]'>
                RELATED TEES
              </h2>
            </div>
          </div>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-5'>
            {related.map((p) => (
              <ProductCard key={p.id} product={p} compact />
            ))}
          </div>
        </div>
      </div>

      {/* Size Chart Modal */}
      {showSizeChart && (
        <div
          className='fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4'
          onClick={() => setShowSizeChart(false)}
        >
          <div
            className='w-full max-w-lg rounded-2xl p-6 animate-fade-in-scale'
            style={{
              background: '#16161C',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className='flex items-center justify-between mb-6'>
              <h2 className='font-display text-xl text-[#F0F0F5]'>
                SIZE CHART & FIT GUIDE
              </h2>
              <button
                onClick={() => setShowSizeChart(false)}
                className='p-2 text-[#888899] hover:text-[#F0F0F5] hover:bg-white/5 rounded-xl'
              >
                ✕
              </button>
            </div>
            <div className='overflow-x-auto'>
              <table className='w-full text-sm'>
                <thead>
                  <tr
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    {['Size', 'Chest', 'Length', 'Shoulder'].map((h) => (
                      <th
                        key={h}
                        className='text-left py-3 px-2 text-xs font-mono text-[#888899] uppercase tracking-widest'
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sizeChartData.map((row) => (
                    <tr
                      key={row.size}
                      style={{
                        borderBottom: '1px solid rgba(255,255,255,0.04)',
                      }}
                    >
                      <td
                        className={`py-3 px-2 font-bold ${selectedSize === row.size ? 'text-[#CCFF00]' : 'text-[#F0F0F5]'}`}
                      >
                        {row.size}
                      </td>
                      <td className='py-3 px-2 text-[#888899]'>{row.chest}</td>
                      <td className='py-3 px-2 text-[#888899]'>{row.length}</td>
                      <td className='py-3 px-2 text-[#888899]'>
                        {row.shoulder}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className='text-xs text-[#555566] mt-4'>
              All measurements are in inches. For oversized fit, we recommend
              going one size up.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
