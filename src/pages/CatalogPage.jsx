/* eslint-disable react-hooks/static-components */
import { useState, useEffect } from 'react'
import { useFilter } from '../contexts/FilterContext'
import { filterOptions } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function CatalogPage({ initialParams = {} }) {
  const {
    filteredProducts,
    search,
    setSearch,
    selectedCategories,
    toggleCategory,
    selectedTypes,
    toggleType,
    selectedSizes,
    toggleSize,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
    activeTag,
    setActiveTag,
    clearFilters,
    activeFilterCount,
  } = useFilter()

  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (initialParams.category) {
      toggleCategory(initialParams.category)
    }
  }, [initialParams.category, toggleCategory])

  const categoryLabels = {
    bollywood: 'Bollywood',
    hollywood: 'Hollywood',
    ott: 'Web Series',
  }
  const typeLabels = {
    dialogues: 'Dialogues',
    minimalist: 'Minimalist',
    graphics: 'Full Graphics',
    oversized: 'Oversized',
  }

  const FilterSidebar = () => (
    <div className='space-y-6'>
      {/* Search */}
      <div>
        <label className='text-xs font-mono text-[#888899] uppercase tracking-widest mb-2 block'>
          Search
        </label>
        <div className='relative'>
          <input
            type='text'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder='Movie, quote, actor...'
            className='w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-[#F0F0F5] placeholder-[#444455] input-glow pr-8'
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className='absolute right-3 top-1/2 -translate-y-1/2 text-[#bebec2] hover:text-[#F0F0F5]'
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Universe */}
      <div>
        <label className='text-xs font-mono text-[#888899] uppercase tracking-widest mb-3 block'>
          Universe
        </label>
        <div className='space-y-2'>
          {filterOptions.categories.map((cat) => (
            <label
              key={cat}
              className='flex items-center gap-3 cursor-pointer group'
            >
              <input
                type='checkbox'
                checked={selectedCategories.includes(cat)}
                onChange={() => {
                  toggleCategory(cat)

                  setActiveTag((prev) =>
                    prev.includes(cat)
                      ? prev.filter((item) => item !== cat)
                      : [...prev, cat],
                  )
                }}
                className='w-4 h-4 rounded'
              />
              <span
                className={`text-sm transition-colors ${selectedCategories.includes(cat) ? 'text-[#f0f0f5]' : 'text-[#888899] group-hover:text-[#F0F0F5]'}`}
              >
                {categoryLabels[cat]}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Type */}
      <div>
        <label className='text-xs font-mono text-[#888899] uppercase tracking-widest mb-3 block'>
          Category
        </label>
        <div className='space-y-2'>
          {filterOptions.types.map((type) => (
            <label
              key={type}
              className='flex items-center gap-3 cursor-pointer group'
            >
              <input
                type='checkbox'
                checked={selectedTypes.includes(type)}
                onChange={() => toggleType(type)}
                className='w-4 h-4 rounded'
              />
              <span
                className={`text-sm transition-colors ${selectedTypes.includes(type) ? 'text-[#f0f0f5]' : 'text-[#888899] group-hover:text-[#F0F0F5]'}`}
              >
                {typeLabels[type] || type}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <label className='text-xs font-mono text-[#888899] uppercase tracking-widest mb-3 block'>
          Size
        </label>
        <div className='flex flex-wrap gap-2'>
          {filterOptions.sizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className='px-3 py-1.5 text-xs rounded-xl font-medium transition-all'
              style={{
                background: selectedSizes.includes(size)
                  ? '#f0f0f5'
                  : 'rgba(255,255,255,0.05)',
                color: selectedSizes.includes(size) ? '#0F0F12' : '#888899',
                border: selectedSizes.includes(size)
                  ? '1px solid #f0f0f5'
                  : '1px solid rgba(255,255,255,0.08)',
                fontWeight: selectedSizes.includes(size) ? 700 : 400,
              }}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className='text-xs font-mono text-[#888899] uppercase tracking-widest mb-3 block'>
          Price — ₹{priceRange[0]} to ₹{priceRange[1]}
        </label>
        <input
          type='range'
          min={0}
          max={2000}
          step={50}
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([priceRange[0], Number(e.target.value)])
          }
          className='w-full'
        />
        <div className='flex justify-between text-xs text-[#bebec2] mt-1'>
          <span>₹0</span>
          <span>₹2,000</span>
        </div>
      </div>

      {/* Clear */}
      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className='w-full py-2.5 text-sm font-semibold text-red-400 border border-red-500/20 rounded-xl hover:bg-red-500/10 transition-all'
        >
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  )

  return (
    <div className='min-h-screen'>
      {/* Page header */}
      <div className='py-12 px-6 max-w-7xl mx-auto'>
        <p className='text-xs font-mono text-[#f0f0f5] uppercase tracking-widest mb-2'>
          Browse Collection
        </p>
        <div className='flex items-end justify-between gap-4 flex-wrap'>
          <h1 className='font-display text-4xl text-[#F0F0F5]'>ALL TEES</h1>
          <p className='text-[#bebec2] text-sm font-mono'>
            {filteredProducts.length} products found
          </p>
        </div>

        {/* Active tag pill */}
        {activeTag.length > 0 && (
          <div className='mt-4 flex items-center gap-3 flex-wrap'>
            <span className='text-sm text-[#888899]'>Filtered by:</span>

            {activeTag.map((tag) => (
              <span
                key={tag}
                className='badge-neon text-xs font-mono font-bold px-3 py-1 rounded-lg flex items-center gap-2'
              >
                {tag}

                <button
                  onClick={() => {
                    setActiveTag((prev) => prev.filter((t) => t !== tag))
                    toggleCategory(tag)
                  }}
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className='max-w-7xl mx-auto px-6 pb-20'>
        <div className='flex gap-8'>
          {/* Desktop Sidebar */}
          <aside className='hidden lg:block w-64 shrink-0'>
            <div
              className='sticky top-24 rounded-2xl p-6'
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <p className='font-display text-sm tracking-wider text-[#F0F0F5] mb-6'>
                FILTERS
              </p>
              <FilterSidebar />
            </div>
          </aside>

          {/* Main content */}
          <div className='flex-1 min-w-0'>
            {/* Sort + Mobile filter bar */}
            <div className='flex items-center justify-between gap-4 mb-6'>
              <button
                onClick={() => setSidebarOpen(true)}
                className='lg:hidden flex items-center gap-2 px-4 py-2.5 text-sm text-[#888899] rounded-xl border border-white/10 hover:border-white/20 hover:text-[#F0F0F5] transition-all'
              >
                <svg
                  width='14'
                  height='14'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                >
                  <line x1='21' y1='6' x2='3' y2='6' />
                  <line x1='15' y1='12' x2='3' y2='12' />
                  <line x1='9' y1='18' x2='3' y2='18' />
                </svg>
                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className='ml-auto bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-[#F0F0F5] input-glow cursor-pointer'
              >
                {filterOptions.sortOptions.map((opt) => (
                  <option
                    key={opt.value}
                    value={opt.value}
                    style={{ background: '#16161C' }}
                  >
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className='flex flex-col items-center justify-center py-24 text-center gap-4'>
                <div className='text-5xl'>🔍</div>
                <p className='font-display text-2xl text-[#888899]'>
                  NO TEES FOUND
                </p>
                <p className='text-sm text-[#bebec2]'>
                  Try adjusting your filters
                </p>
                <button
                  onClick={clearFilters}
                  className='mt-4 px-6 py-3 bg-[#f0f0f5] text-[#0F0F12] font-bold rounded-xl hover:bg-[#dadada] transition-all'
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5'>
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {sidebarOpen && (
        <>
          <div
            className='fixed inset-0 bg-black/60 z-40'
            onClick={() => setSidebarOpen(false)}
          />
          <div
            className='fixed left-0 top-0 bottom-0 w-80 z-50 overflow-y-auto p-6 animate-slide-in-right'
            style={{
              background: '#16161C',
              borderRight: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div className='flex items-center justify-between mb-6'>
              <p className='font-display text-sm tracking-wider text-[#F0F0F5]'>
                FILTERS
              </p>
              <button
                onClick={() => setSidebarOpen(false)}
                className='p-2 text-[#888899] hover:text-[#F0F0F5] hover:bg-white/5 rounded-xl'
              >
                ✕
              </button>
            </div>
            <FilterSidebar />
            <button
              onClick={() => setSidebarOpen(false)}
              className='w-full mt-8 py-3 font-bold text-[#0F0F12] bg-[#f0f0f5] rounded-xl hover:bg-[#dadada] glow-neon-sm transition-all'
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </>
      )}
    </div>
  )
}
