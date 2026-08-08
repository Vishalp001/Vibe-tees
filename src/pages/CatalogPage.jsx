/* eslint-disable react-hooks/static-components */

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useFilter } from '../contexts/FilterContext'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function CatalogPage() {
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

    selectedTrending,
    toggleTrending,

    priceRange,
    setPriceRange,

    sortBy,
    setSortBy,

    applyUrlFilter,
    clearFilters,

    activeFilterCount,
  } = useFilter()

  const [searchParams, setSearchParams] = useSearchParams()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const filterFromUrl = searchParams.get('filter')

  // -----------------------------
  // FILTER OPTIONS
  // -----------------------------

  const filterOptions = {
    categories: ['bollywood', 'hollywood', 'ott'],

    types: ['dialogues', 'minimalist', 'graphics', 'oversized'],

    sizes: [...new Set(products.flatMap((product) => product.sizes))],

    sortOptions: [
      {
        value: 'popular',
        label: 'Most Popular',
      },
      {
        value: 'newest',
        label: 'Newest',
      },
      {
        value: 'price-asc',
        label: 'Price: Low to High',
      },
      {
        value: 'price-desc',
        label: 'Price: High to Low',
      },
      {
        value: 'rating',
        label: 'Highest Rated',
      },
    ],
  }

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

  // -----------------------------
  // URL FILTER
  // -----------------------------

  useEffect(() => {
    if (filterFromUrl) {
      applyUrlFilter(filterFromUrl)
    }
  }, [filterFromUrl, applyUrlFilter])

  // -----------------------------
  // ACTIVE FILTERS
  // -----------------------------

  const activeFilters = useMemo(() => {
    const filters = []

    // Trending
    if (selectedTrending) {
      filters.push({
        key: 'trending',
        label: 'Trending',
        type: 'trending',
      })
    }

    // Categories
    selectedCategories.forEach((category) => {
      filters.push({
        key: `category-${category}`,
        label: categoryLabels[category] || category,
        type: 'category',
        value: category,
      })
    })

    // Types
    selectedTypes.forEach((type) => {
      filters.push({
        key: `type-${type}`,
        label: typeLabels[type] || type,
        type: 'type',
        value: type,
      })
    })

    // Sizes
    selectedSizes.forEach((size) => {
      filters.push({
        key: `size-${size}`,
        label: size,
        type: 'size',
        value: size,
      })
    })

    // Price
    if (priceRange[0] > 0 || priceRange[1] < 2000) {
      filters.push({
        key: 'price',
        label: `₹${priceRange[0]} - ₹${priceRange[1]}`,
        type: 'price',
      })
    }

    return filters
  }, [
    selectedTrending,
    selectedCategories,
    selectedTypes,
    selectedSizes,
    priceRange,
  ])

  // -----------------------------
  // REMOVE INDIVIDUAL FILTER
  // -----------------------------

  const removeFilter = (filter) => {
    if (filter.type === 'trending') {
      toggleTrending()
      return
    }

    if (filter.type === 'category') {
      toggleCategory(filter.value)
      return
    }

    if (filter.type === 'type') {
      toggleType(filter.value)
      return
    }

    if (filter.type === 'size') {
      toggleSize(filter.value)
      return
    }

    if (filter.type === 'price') {
      setPriceRange([0, 2000])
    }
  }

  // -----------------------------
  // CLEAR ALL FILTERS
  // -----------------------------

  const handleClearFilters = () => {
    clearFilters()

    const params = new URLSearchParams(searchParams)
    params.delete('filter')
    setSearchParams(params)
  }

  // -----------------------------
  // FILTER SIDEBAR
  // -----------------------------

  const FilterSidebar = () => (
    <div className='space-y-7'>
      {/* SEARCH */}
      <div>
        <label className='text-xs font-mono text-[#888899] uppercase tracking-widest mb-3 block'>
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

      {/* UNIVERSE */}
      <div>
        <label className='text-xs font-mono text-[#888899] uppercase tracking-widest mb-3 block'>
          Universe
        </label>

        <div className='space-y-2'>
          {/* TRENDING */}
          <label className='flex items-center gap-3 cursor-pointer group'>
            <input
              type='checkbox'
              checked={selectedTrending}
              onChange={toggleTrending}
              className='w-4 h-4 rounded'
            />

            <span
              className={`text-sm transition-colors ${
                selectedTrending
                  ? 'text-[#f0f0f5]'
                  : 'text-[#888899] group-hover:text-[#F0F0F5]'
              }`}
            >
              Trending
            </span>
          </label>

          {/* CATEGORIES */}
          {filterOptions.categories.map((category) => {
            const checked = selectedCategories.includes(category)

            return (
              <label
                key={category}
                className='flex items-center gap-3 cursor-pointer group'
              >
                <input
                  type='checkbox'
                  checked={checked}
                  onChange={() => toggleCategory(category)}
                  className='w-4 h-4 rounded'
                />

                <span
                  className={`text-sm transition-colors ${
                    checked
                      ? 'text-[#f0f0f5]'
                      : 'text-[#888899] group-hover:text-[#F0F0F5]'
                  }`}
                >
                  {categoryLabels[category]}
                </span>
              </label>
            )
          })}
        </div>
      </div>

      {/* TYPE */}
      <div>
        <label className='text-xs font-mono text-[#888899] uppercase tracking-widest mb-3 block'>
          Category
        </label>

        <div className='space-y-2'>
          {filterOptions.types.map((type) => {
            const checked = selectedTypes.includes(type)

            return (
              <label
                key={type}
                className='flex items-center gap-3 cursor-pointer group'
              >
                <input
                  type='checkbox'
                  checked={checked}
                  onChange={() => toggleType(type)}
                  className='w-4 h-4 rounded'
                />

                <span
                  className={`text-sm transition-colors ${
                    checked
                      ? 'text-[#f0f0f5]'
                      : 'text-[#888899] group-hover:text-[#F0F0F5]'
                  }`}
                >
                  {typeLabels[type] || type}
                </span>
              </label>
            )
          })}
        </div>
      </div>

      {/* SIZE */}
      <div>
        <label className='text-xs font-mono text-[#888899] uppercase tracking-widest mb-3 block'>
          Size
        </label>

        <div className='flex flex-wrap gap-2'>
          {filterOptions.sizes.map((size) => {
            const checked = selectedSizes.includes(size)

            return (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className='px-3 py-1.5 text-xs rounded-xl font-medium transition-all'
                style={{
                  background: checked ? '#f0f0f5' : 'rgba(255,255,255,0.05)',
                  color: checked ? '#0F0F12' : '#888899',
                  border: checked
                    ? '1px solid #f0f0f5'
                    : '1px solid rgba(255,255,255,0.08)',
                  fontWeight: checked ? 700 : 400,
                }}
              >
                {size}
              </button>
            )
          })}
        </div>
      </div>

      {/* PRICE */}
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

      {/* CLEAR */}
      {activeFilterCount > 0 && (
        <button
          onClick={handleClearFilters}
          className='w-full py-2.5 text-sm font-semibold text-red-400 border border-red-500/20 rounded-xl hover:bg-red-500/10 transition-all'
        >
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  )

  return (
    <div className='min-h-screen pt-24'>
      {/* HEADER */}
      <div className='max-w-7xl mx-auto px-6 pt-8 pb-8'>
        <p className='text-xs font-mono text-[#888899] tracking-widest mb-3'>
          COLLECTION
        </p>

        <h1 className='font-display text-4xl md:text-5xl text-[#F0F0F5]'>
          Browse Collection
        </h1>

        <p className='text-sm text-[#888899] mt-2'>ALL TEES</p>

        <p className='text-sm text-[#bebec2] mt-4'>
          {filteredProducts.length} products found
        </p>

        {/* SEARCH BY */}
        {search.trim() && (
          <div className='mt-4 flex items-center gap-3 flex-wrap'>
            <span className='text-sm text-[#888899]'>Search by:</span>

            <span className='badge-neon text-xs font-mono font-bold px-3 py-1 rounded-lg flex items-center gap-2'>
              "{search}"
              <button
                onClick={() => setSearch('')}
                className='hover:text-red-400'
              >
                ✕
              </button>
            </span>
          </div>
        )}

        {/* FILTERED BY */}
        {activeFilters.length > 0 && (
          <div className='mt-4 flex items-center gap-3 flex-wrap'>
            <span className='text-sm text-[#888899]'>Filtered by:</span>

            {activeFilters.map((filter) => (
              <span
                key={filter.key}
                className='badge-neon text-xs font-mono font-bold px-3 py-1 rounded-lg flex items-center gap-2'
              >
                {filter.label}

                <button
                  onClick={() => removeFilter(filter)}
                  className='hover:text-red-400'
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className='max-w-7xl mx-auto px-6 pb-20'>
        <div className='flex gap-8'>
          {/* DESKTOP SIDEBAR */}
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

          {/* MAIN */}
          <div className='flex-1 min-w-0'>
            <div className='flex items-center justify-between gap-4 mb-6'>
              <button
                onClick={() => setSidebarOpen(true)}
                className='lg:hidden flex items-center gap-2 px-4 py-2.5 text-sm text-[#888899] rounded-xl border border-white/10 hover:border-white/20 hover:text-[#F0F0F5] transition-all'
              >
                Filters
                {activeFilterCount > 0 && ` (${activeFilterCount})`}
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className='ml-auto bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-[#F0F0F5] input-glow cursor-pointer'
              >
                {filterOptions.sortOptions.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                    style={{
                      background: '#16161C',
                    }}
                  >
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* PRODUCTS */}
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
                  onClick={handleClearFilters}
                  className='mt-4 px-6 py-3 bg-[#f0f0f5] text-[#0F0F12] font-bold rounded-xl hover:bg-[#dadada] transition-all'
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5'>
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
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
