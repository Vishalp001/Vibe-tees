import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
// import { useRouter } from '../contexts/RouterContext'
import { products } from '../data/products'
import { useNavigate } from 'react-router-dom'

const STATUS_COLORS = {
  delivered: 'badge-neon',
  dispatched: 'badge-cyan',
  placed: 'badge-purple',
  printing: 'badge-purple',
}

const STATUS_LABELS = {
  delivered: '✅ Delivered',
  dispatched: '🚚 Dispatched',
  placed: '📦 Order Placed',
  printing: '🖨️ Printing',
}

export default function AccountPage() {
  const { user, logout, openLogin } = useAuth()
  const navigate = useNavigate()
  console.log('User', user)
  const [activeTab, setActiveTab] = useState('orders')

  if (!user) {
    return (
      <div className='min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center'>
        <div className='text-6xl'>👤</div>
        <h1 className='font-display text-4xl text-[#F0F0F5]'>
          SIGN IN TO CONTINUE
        </h1>
        <p className='text-[#555566]'>
          Access your orders, wishlist, and saved addresses
        </p>
        <button
          onClick={openLogin}
          className='px-8 py-4 font-bold text-[#0F0F12] bg-[#CCFF00] rounded-2xl hover:bg-[#d4ff33] glow-neon transition-all'
        >
          Login / Sign Up
        </button>
      </div>
    )
  }

  const tabs = [
    { id: 'orders', label: 'My Orders' },
    { id: 'addresses', label: 'Addresses' },
    { id: 'wishlist', label: 'Wishlist' },
  ]

  return (
    <div className='min-h-screen py-12 px-6 max-w-6xl mx-auto'>
      {/* Profile header */}
      <div
        className='rounded-2xl p-8 mb-8'
        style={{
          background: 'rgba(124,58,237,0.08)',
          border: '1px solid rgba(124,58,237,0.2)',
        }}
      >
        <div className='flex items-center gap-6'>
          <div className='w-16 h-16 rounded-2xl bg-[#7C3AED]/30 border border-[#7C3AED]/50 flex items-center justify-center text-2xl font-bold text-[#a78bfa] font-display glow-purple'>
            {user.avatar}
          </div>
          <div className='flex-1'>
            <h1 className='font-display text-3xl text-[#F0F0F5]'>
              {user.name.toUpperCase()}
            </h1>
            <p className='text-sm text-[#888899] mt-0.5'>{user.email}</p>
            <p className='text-sm text-[#888899]'>{user.phone}</p>
          </div>
          <button
            onClick={() => {
              logout()
              navigate('home')
            }}
            className='px-4 py-2.5 text-sm font-semibold text-red-400 border border-red-500/20 rounded-xl hover:bg-red-500/10 transition-all'
          >
            Logout
          </button>
        </div>

        <div
          className='grid grid-cols-3 gap-4 mt-6 pt-6'
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          {[
            ['Total Orders', user.orders.length],
            ['Wishlist Items', user.wishlist.length],
            ['Saved Addresses', user.addresses.length],
          ].map(([label, val]) => (
            <div key={label} className='text-center'>
              <p className='font-display text-2xl text-[#CCFF00]'>{val}</p>
              <p className='text-xs text-[#555566] mt-0.5'>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div
        className='flex gap-1 mb-6 p-1 rounded-xl'
        style={{ background: 'rgba(255,255,255,0.04)', width: 'fit-content' }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className='px-5 py-2.5 text-sm font-semibold rounded-lg transition-all'
            style={{
              background: activeTab === tab.id ? '#CCFF00' : 'transparent',
              color: activeTab === tab.id ? '#0F0F12' : '#888899',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ORDERS TAB */}
      {activeTab === 'orders' && (
        <div className='space-y-4'>
          {user.orders.length === 0 ? (
            <div className='text-center py-16'>
              <div className='text-5xl mb-4'>📦</div>
              <p className='font-display text-2xl text-[#888899]'>
                NO ORDERS YET
              </p>
              <button
                onClick={() => navigate('catalog')}
                className='mt-4 px-6 py-3 bg-[#CCFF00] text-[#0F0F12] font-bold rounded-xl hover:bg-[#d4ff33] transition-all'
              >
                Shop Now
              </button>
            </div>
          ) : (
            user.orders.map((order) => (
              <div
                key={order.id}
                className='rounded-2xl p-6'
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <div className='flex items-start justify-between gap-4 mb-4'>
                  <div>
                    <div className='flex items-center gap-3 mb-1'>
                      <p className='font-mono text-sm text-[#CCFF00] font-bold'>
                        #{order.id}
                      </p>
                      <span
                        className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${STATUS_COLORS[order.status] || 'badge-purple'}`}
                      >
                        {STATUS_LABELS[order.status] || order.status}
                      </span>
                    </div>
                    <p className='text-xs text-[#555566]'>
                      Ordered: {order.date}
                    </p>
                  </div>
                  <p className='font-bold text-[#F0F0F5]'>
                    ₹{order.total.toLocaleString()}
                  </p>
                </div>

                <div className='space-y-2 mb-4'>
                  {order.items.map((item, i) => (
                    <div
                      key={i}
                      className='flex items-center justify-between text-sm'
                    >
                      <div>
                        <span className='text-[#F0F0F5]'>{item.name}</span>
                        <span className='text-[#555566] ml-2'>
                          Size {item.size} × {item.qty}
                        </span>
                      </div>
                      <span className='text-[#888899]'>
                        ₹{(item.price * item.qty).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className='flex gap-3'>
                  <button
                    onClick={() => navigate('tracking')}
                    className='px-4 py-2 text-sm font-semibold text-[#CCFF00] border border-[#CCFF00]/30 rounded-xl hover:bg-[#CCFF00]/10 transition-all'
                  >
                    Track Order
                  </button>
                  <button className='px-4 py-2 text-sm text-[#888899] border border-white/08 rounded-xl hover:border-white/15 hover:text-[#F0F0F5] transition-all'>
                    Download Invoice
                  </button>
                  {order.status === 'delivered' && (
                    <button className='px-4 py-2 text-sm text-[#888899] border border-white/08 rounded-xl hover:border-white/15 hover:text-[#F0F0F5] transition-all'>
                      Return / Exchange
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ADDRESSES TAB */}
      {activeTab === 'addresses' && (
        <div className='space-y-4'>
          {user.addresses.map((addr) => (
            <div
              key={addr.id}
              className='rounded-2xl p-6'
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div className='flex items-start justify-between gap-4'>
                <div>
                  <div className='flex items-center gap-2 mb-2'>
                    <p className='font-semibold text-[#F0F0F5]'>{addr.name}</p>
                    {addr.isDefault && (
                      <span className='badge-neon text-xs font-mono px-2 py-0.5 rounded-md'>
                        Default
                      </span>
                    )}
                  </div>
                  <p className='text-sm text-[#888899]'>{addr.line1}</p>
                  {addr.line2 && (
                    <p className='text-sm text-[#888899]'>{addr.line2}</p>
                  )}
                  <p className='text-sm text-[#888899]'>
                    {addr.city}, {addr.state} — {addr.pincode}
                  </p>
                  <p className='text-sm text-[#888899] mt-1'>{addr.phone}</p>
                </div>
                <div className='flex gap-2'>
                  <button className='px-3 py-1.5 text-xs text-[#888899] border border-white/08 rounded-lg hover:text-[#F0F0F5] hover:border-white/15 transition-all'>
                    Edit
                  </button>
                  <button className='px-3 py-1.5 text-xs text-red-400 border border-red-500/20 rounded-lg hover:bg-red-500/10 transition-all'>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          <button className='w-full py-4 text-sm text-[#888899] border border-dashed border-white/10 rounded-2xl hover:border-white/20 hover:text-[#F0F0F5] transition-all'>
            + Add New Address
          </button>
        </div>
      )}

      {/* WISHLIST TAB */}
      {activeTab === 'wishlist' && (
        <div>
          {user.wishlist.length === 0 ? (
            <div className='text-center py-16'>
              <div className='text-5xl mb-4'>❤️</div>
              <p className='font-display text-2xl text-[#888899]'>
                WISHLIST EMPTY
              </p>
              <button
                onClick={() => navigate('catalog')}
                className='mt-4 px-6 py-3 bg-[#CCFF00] text-[#0F0F12] font-bold rounded-xl hover:bg-[#d4ff33] transition-all'
              >
                Discover Tees
              </button>
            </div>
          ) : (
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
              {user.wishlist.map((productId) => {
                const product = products.find((p) => p.id === productId)
                if (!product) return null
                return (
                  <div
                    key={productId}
                    onClick={() => navigate('product', { productId })}
                    className='rounded-xl overflow-hidden cursor-pointer card-hover'
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                    }}
                  >
                    <div className='aspect-square bg-[#1C1C26]'>
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className='w-full h-full object-cover'
                      />
                    </div>
                    <div className='p-3'>
                      <p className='font-semibold text-sm text-[#F0F0F5] truncate'>
                        {product.name}
                      </p>
                      <p className='text-xs text-[#888899]'>{product.movie}</p>
                      <p className='font-bold text-[#CCFF00] mt-1'>
                        ₹{product.price}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
