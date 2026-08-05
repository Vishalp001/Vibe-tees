import { useState, useRef, useEffect } from 'react'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../contexts/AuthContext'
import { useFilter } from '../../contexts/FilterContext'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const { totalItems, setIsDrawerOpen } = useCart()
  const {
    user,
    openLogin,
    //  openSignup,
    //  isWishlisted
  } = useAuth()
  const { search, setSearch, searchSuggestions, setActiveTag } = useFilter()
  const [showSearch, setShowSearch] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const { logout } = useAuth()
  const searchRef = useRef(null)

  const wishlistCount = user?.wishlist?.length ?? 0

  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const navLinks = [
    { label: 'Bollywood', tag: 'bollywood' },
    { label: 'Hollywood', tag: 'hollywood' },
    { label: 'Web Series', tag: 'ott' },
    { label: 'Trending', tag: 'trending' },
  ]

  // const navLinks = [
  //   { label: 'Home', tag: 'bollywood' },
  //   { label: 'About', tag: 'hollywood' },
  //   { label: 'Serivces', tag: 'ott' },
  //   { label: 'Connect', tag: 'trending' },
  // ]

  const handleNavLink = (link) => {
    if (link.tag) {
      setActiveTag(null)
      navigate('catalog', { category: link.tag })
    } else {
      navigate('catalog', { sort: 'popular' })
    }
    setMobileMenuOpen(false)
  }

  const handleSuggestionClick = (suggestion) => {
    setSearch('')
    setShowSuggestions(false)
    navigate('product', { productId: suggestion.id })
  }

  return (
    <nav
      className='fixed top-0 left-0 right-0 z-50 glass-dark'
      style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6'>
        <div className='flex items-center justify-between h-16'>
          {/* Logo */}
          <Link to={'/'}>
            <button className='font-display text-xl tracking-widest text-white text-glow-neon shrink-0 hover:opacity-80 transition-opacity'>
              CULT THREADS
            </button>
          </Link>

          {/* Desktop Nav Links */}
          <div className='hidden md:flex items-center gap-1'>
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => navigate(link.tag)}
                className='px-4 py-2 text-sm font-medium text-[#F0F0F5] hover:text-[#F0F0F5] hover:bg-white/5 rounded-lg transition-all duration-200'
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Search + Actions */}
          <div className='flex items-center gap-2'>
            {/* Search */}
            <div className='relative' ref={searchRef}>
              {showSearch ? (
                <div className='flex items-center gap-2'>
                  <div className='relative'>
                    <input
                      autoFocus
                      type='text'
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value)
                        setShowSuggestions(true)
                      }}
                      onFocus={() => setShowSuggestions(true)}
                      placeholder='Search movies, dialogues...'
                      className='w-64 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-[#F0F0F5] placeholder-[#444455] input-glow transition-all'
                    />
                    {/* Suggestions */}
                    {showSuggestions && searchSuggestions.length > 0 && (
                      <div className='absolute top-full mt-2 left-0 right-0 glass rounded-xl overflow-hidden z-50 animate-fade-in'>
                        {searchSuggestions.map((s, i) => (
                          <button
                            key={i}
                            onClick={() => handleSuggestionClick(s)}
                            className='w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left'
                          >
                            <span className='text-[#888899] text-xs font-mono uppercase'>
                              {s.type === 'movie' ? '🎬' : '💬'}
                            </span>
                            <span className='text-sm text-[#F0F0F5] truncate'>
                              {s.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setShowSearch(false)
                      setSearch('')
                      setShowSuggestions(false)
                    }}
                    className='p-2 text-[#888899] hover:text-[#F0F0F5] transition-colors'
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowSearch(true)}
                  className='p-2.5 text-[#888899] hover:text-[#F0F0F5] hover:bg-white/5 rounded-xl transition-all'
                  aria-label='Search'
                >
                  <svg
                    width='18'
                    height='18'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  >
                    <circle cx='11' cy='11' r='8' />
                    <path d='m21 21-4.35-4.35' />
                  </svg>
                </button>
              )}
            </div>

            {/* Wishlist */}
            <button
              onClick={() => (user ? navigate('/account') : openLogin())}
              className='relative p-2.5 text-[#888899] hover:text-[#F0F0F5] hover:bg-white/5 rounded-xl transition-all'
              aria-label='Wishlist'
            >
              <svg
                width='18'
                height='18'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              >
                <path d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' />
              </svg>
              {wishlistCount > 0 && (
                <span className='absolute -top-1 -right-1 bg-[#7C3AED] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold leading-none'>
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className='relative p-2.5 text-[#888899] hover:text-[#ccff00] hover:bg-[#ccff00]/10 rounded-xl transition-all'
              aria-label='Cart'
            >
              <svg
                width='18'
                height='18'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              >
                <path d='M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z' />
                <line x1='3' y1='6' x2='21' y2='6' />
                <path d='M16 10a4 4 0 0 1-8 0' />
              </svg>
              {totalItems > 0 && (
                <span className='absolute -top-1 -right-1 bg-[#ccff00] text-[#0F0F12] text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold leading-none glow-neon-sm'>
                  {totalItems}
                </span>
              )}
            </button>

            {/* User */}
            <div className='relative'>
              {user ? (
                <>
                  <button
                    onClick={() => setShowUserMenu((v) => !v)}
                    className='w-9 h-9 rounded-xl bg-[#7C3AED]/20 border border-[#7C3AED]/40 flex items-center justify-center text-xs font-bold text-[#a78bfa] hover:bg-[#7C3AED]/30 transition-all'
                  >
                    {user.avatar}
                  </button>
                  {showUserMenu && (
                    <div className='absolute right-0 top-full mt-2 w-48 glass rounded-xl overflow-hidden animate-fade-in'>
                      <button
                        onClick={() => {
                          navigate('/account')
                          setShowUserMenu(false)
                        }}
                        className='w-full text-left px-4 py-3 text-sm text-[#F0F0F5] hover:bg-white/5 transition-colors'
                      >
                        My Account
                      </button>
                      <button
                        onClick={() => {
                          navigate('tracking')
                          setShowUserMenu(false)
                        }}
                        className='w-full text-left px-4 py-3 text-sm text-[#F0F0F5] hover:bg-white/5 transition-colors'
                      >
                        Track Order
                      </button>
                      <hr style={{ borderColor: 'rgba(255,255,255,0.06)' }} />
                      <button
                        onClick={() => {
                          logout()
                          setShowUserMenu(false)
                        }}
                        className='w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors'
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <button
                  onClick={() => {
                    openLogin()
                  }}
                  className='px-4 py-2 text-sm font-semibold text-[#0F0F12] bg-[#fff] rounded-xl hover:bg-[#d4ff33] glow-neon-sm transition-all'
                >
                  Login
                </button>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className='md:hidden p-2.5 text-[#888899] hover:text-[#F0F0F5] hover:bg-white/5 rounded-xl transition-all'
            >
              <svg
                width='18'
                height='18'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
              >
                <line x1='3' y1='6' x2='21' y2='6' />
                <line x1='3' y1='12' x2='21' y2='12' />
                <line x1='3' y1='18' x2='21' y2='18' />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className='md:hidden glass-dark border-t border-white/5 px-4 py-4 animate-fade-in'>
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavLink(link)}
              className='w-full text-left px-4 py-3 text-sm font-medium text-[#888899] hover:text-[#F0F0F5] hover:bg-white/5 rounded-xl transition-all'
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
