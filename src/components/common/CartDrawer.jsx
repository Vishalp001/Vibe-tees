import { useState } from 'react'
import { useCart } from '../../contexts/CartContext'
import { useNavigate } from 'react-router-dom'

export default function CartDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    subtotal,
    discount,
    shipping,
    total,
    isDrawerOpen,
    setIsDrawerOpen,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useCart()
  const navigate = useNavigate()

  const [couponInput, setCouponInput] = useState('')
  const [couponMsg, setCouponMsg] = useState(null)

  const handleApplyCoupon = () => {
    const result = applyCoupon(couponInput)
    setCouponMsg(result)
    if (result.success) setCouponInput('')
    setTimeout(() => setCouponMsg(null), 3000)
  }

  if (!isDrawerOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className='fixed inset-0 bg-black/60 backdrop-blur-sm z-40'
        onClick={() => setIsDrawerOpen(false)}
      />

      {/* Drawer */}
      <div
        className='fixed right-0 top-0 bottom-0 w-full max-w-md z-50 flex flex-col animate-slide-in-right'
        style={{
          background: '#16161C',
          borderLeft: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {/* Header */}
        <div
          className='flex items-center justify-between px-6 py-5'
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div>
            <h2 className='font-display text-lg tracking-wider text-[#F0F0F5]'>
              YOUR BAG
            </h2>
            <p className='text-xs text-[#888899] mt-0.5'>
              {items.length} item{items.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className='p-2 text-[#888899] hover:text-[#F0F0F5] hover:bg-white/5 rounded-xl transition-all'
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className='flex-1 overflow-y-auto px-6 py-4 space-y-4'>
          {items.length === 0 ? (
            <div className='flex flex-col items-center justify-center h-full gap-4 text-center'>
              <div className='text-5xl'>🛒</div>
              <p className='font-display text-xl text-[#888899] tracking-wider'>
                YOUR BAG IS EMPTY
              </p>
              <p className='text-sm text-[#bebec2]'>Add some iconic tees!</p>
              <button
                onClick={() => {
                  setIsDrawerOpen(false)
                  navigate('catalog')
                }}
                className='mt-4 px-6 py-3 bg-[#f0f0f5] text-[#0F0F12] font-bold rounded-xl hover:bg-[#dadada] transition-all'
              >
                Shop Now
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className='flex gap-4 p-4 rounded-xl'
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div className='w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-[#1C1C26]'>
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className='w-full h-full object-cover'
                  />
                </div>
                <div className='flex-1 min-w-0'>
                  <p className='font-semibold text-sm text-[#F0F0F5] truncate'>
                    {item.product.name}
                  </p>
                  <p className='text-xs text-[#888899] mt-0.5'>
                    {item.product.movie}
                  </p>
                  <div className='flex items-center gap-2 mt-1'>
                    <span className='text-xs font-mono text-[#f0f0f5] bg-[#f0f0f5]/10 px-2 py-0.5 rounded-md'>
                      SIZE: {item.size}
                    </span>
                  </div>
                  <div className='flex items-center justify-between mt-3'>
                    <div className='flex items-center gap-1 bg-white/5 rounded-lg'>
                      <button
                        onClick={() =>
                          updateQuantity(item.key, item.quantity - 1)
                        }
                        className='w-7 h-7 flex items-center justify-center text-[#888899] hover:text-[#F0F0F5] transition-colors'
                      >
                        −
                      </button>
                      <span className='w-6 text-center text-sm font-semibold text-[#F0F0F5]'>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.key, item.quantity + 1)
                        }
                        className='w-7 h-7 flex items-center justify-center text-[#888899] hover:text-[#F0F0F5] transition-colors'
                      >
                        +
                      </button>
                    </div>
                    <div className='flex items-center gap-3'>
                      <span className='font-bold text-[#F0F0F5]'>
                        ₹{(item.product.price * item.quantity).toLocaleString()}
                      </span>
                      <button
                        onClick={() => removeItem(item.key)}
                        className='text-[#bebec2] hover:text-red-400 transition-colors'
                      >
                        <svg
                          width='14'
                          height='14'
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='2'
                        >
                          <polyline points='3 6 5 6 21 6' />
                          <path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className='px-6 py-5 space-y-4'
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            {/* Coupon */}
            {!appliedCoupon ? (
              <div className='flex gap-2'>
                <input
                  type='text'
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder='COUPON CODE'
                  className='flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F0F0F5] placeholder-[#444455] font-mono input-glow'
                />
                <button
                  onClick={handleApplyCoupon}
                  className='px-4 py-2.5 text-sm font-bold text-[#0F0F12] bg-[#f0f0f5] rounded-xl hover:bg-[#dadada] transition-all'
                >
                  Apply
                </button>
              </div>
            ) : (
              <div className='flex items-center justify-between px-3 py-2.5 rounded-xl badge-neon'>
                <span className='text-sm font-mono font-bold'>
                  {appliedCoupon.code} — {appliedCoupon.percent}% OFF
                </span>
                <button
                  onClick={removeCoupon}
                  className='text-xs text-[#888899] hover:text-[#F0F0F5]'
                >
                  Remove
                </button>
              </div>
            )}
            {couponMsg && (
              <p
                className={`text-xs text-center font-medium ${couponMsg.success ? 'text-[#f0f0f5]' : 'text-red-400'}`}
              >
                {couponMsg.message}
              </p>
            )}

            {/* Price breakdown */}
            <div className='space-y-2'>
              <div className='flex justify-between text-sm text-[#888899]'>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className='flex justify-between text-sm text-[#f0f0f5]'>
                  <span>Discount</span>
                  <span>−₹{discount.toLocaleString()}</span>
                </div>
              )}
              <div className='flex justify-between text-sm text-[#888899]'>
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <span className='text-[#f0f0f5]'>FREE</span>
                  ) : (
                    `₹${shipping}`
                  )}
                </span>
              </div>
              <hr style={{ borderColor: 'rgba(255,255,255,0.06)' }} />
              <div className='flex justify-between font-bold text-[#F0F0F5]'>
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>

            <div className='grid grid-cols-2 gap-3'>
              <button
                onClick={() => {
                  setIsDrawerOpen(false)
                  navigate('cart')
                }}
                className='py-3 text-sm font-semibold text-[#F0F0F5] rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all'
              >
                View Cart
              </button>
              <button
                onClick={() => {
                  setIsDrawerOpen(false)
                  navigate('checkout')
                }}
                className='py-3 text-sm font-bold text-[#0F0F12] bg-[#f0f0f5] rounded-xl hover:bg-[#dadada] glow-neon-sm transition-all'
              >
                Checkout →
              </button>
            </div>

            <p className='text-center text-xs text-[#bebec2]'>
              {shipping > 0
                ? `Add ₹${999 - subtotal} more for FREE shipping`
                : '🎉 You have free shipping!'}
            </p>
          </div>
        )}
      </div>
    </>
  )
}
