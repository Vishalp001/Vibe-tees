import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from 'react'
import { products } from '../data/products'

const FilterContext = createContext(null)

export function FilterProvider({ children }) {
  const [search, setSearch] = useState('')
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedTypes, setSelectedTypes] = useState([])
  const [selectedSizes, setSelectedSizes] = useState([])
  const [selectedTrending, setSelectedTrending] = useState(false)
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [sortBy, setSortBy] = useState('popular')
  const [activeTag, setActiveTag] = useState([])

  // -----------------------------
  // CATEGORY
  // -----------------------------

  const toggleCategory = useCallback((category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category],
    )
  }, [])

  // -----------------------------
  // TYPE
  // -----------------------------

  const toggleType = useCallback((type) => {
    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.filter((item) => item !== type)
        : [...prev, type],
    )
  }, [])

  // -----------------------------
  // SIZE
  // -----------------------------

  const toggleSize = useCallback((size) => {
    setSelectedSizes((prev) =>
      prev.includes(size)
        ? prev.filter((item) => item !== size)
        : [...prev, size],
    )
  }, [])

  // -----------------------------
  // TRENDING
  // -----------------------------

  const toggleTrending = useCallback(() => {
    setSelectedTrending((prev) => !prev)
  }, [])

  // -----------------------------
  // TAG
  // -----------------------------

  const toggleTag = useCallback((tag) => {
    setActiveTag((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    )
  }, [])

  // -----------------------------
  // APPLY URL FILTER
  // -----------------------------

  const applyUrlFilter = useCallback((filter) => {
    // Reset only filter-related state
    setSelectedCategories([])
    setSelectedTypes([])
    setSelectedSizes([])
    setSelectedTrending(false)
    setActiveTag([])

    if (!filter) {
      return
    }

    const normalizedFilter = filter.toLowerCase().trim()

    // Trending
    if (normalizedFilter === 'trending') {
      setSelectedTrending(true)
      setActiveTag(['trending'])
      return
    }

    // Categories
    if (['bollywood', 'hollywood', 'ott'].includes(normalizedFilter)) {
      setSelectedCategories([normalizedFilter])
      return
    }

    // Types
    if (
      ['dialogues', 'minimalist', 'graphics', 'oversized'].includes(
        normalizedFilter,
      )
    ) {
      setSelectedTypes([normalizedFilter])
      return
    }

    // Other tags
    setActiveTag([normalizedFilter])
  }, [])

  // -----------------------------
  // CLEAR FILTERS
  // -----------------------------

  const clearFilters = useCallback(() => {
    setSelectedCategories([])
    setSelectedTypes([])
    setSelectedSizes([])
    setSelectedTrending(false)
    setPriceRange([0, 2000])
    setSortBy('popular')
    setActiveTag([])
    setSearch('')
  }, [])

  // -----------------------------
  // FILTER PRODUCTS
  // -----------------------------

  const filteredProducts = useMemo(() => {
    let result = [...products]

    // -----------------------------
    // SEARCH
    // -----------------------------

    if (search.trim()) {
      const q = search.toLowerCase().trim()

      result = result.filter((product) => {
        const name = product.name?.toLowerCase() || ''
        const movie = product.movie?.toLowerCase() || ''
        const actor = product.actor?.toLowerCase() || ''
        const shortQuote = product.shortQuote?.toLowerCase() || ''
        const fullQuote = product.fullQuote?.toLowerCase() || ''

        const tags = Array.isArray(product.tags)
          ? product.tags.map((tag) => tag.toLowerCase())
          : []

        return (
          name.includes(q) ||
          movie.includes(q) ||
          actor.includes(q) ||
          shortQuote.includes(q) ||
          fullQuote.includes(q) ||
          tags.some((tag) => tag.includes(q))
        )
      })
    }

    // -----------------------------
    // ACTIVE TAGS
    // -----------------------------

    if (activeTag.length > 0) {
      result = result.filter((product) =>
        activeTag.some((tag) => {
          const normalizedTag = tag.toLowerCase().trim()

          // Trending
          if (normalizedTag === 'trending') {
            return product.trending === true
          }

          // Category
          if (product.category?.toLowerCase() === normalizedTag) {
            return true
          }

          // Exact tag
          if (
            Array.isArray(product.tags) &&
            product.tags.some(
              (productTag) => productTag.toLowerCase() === normalizedTag,
            )
          ) {
            return true
          }

          // Partial tag
          if (
            Array.isArray(product.tags) &&
            product.tags.some((productTag) =>
              productTag.toLowerCase().includes(normalizedTag),
            )
          ) {
            return true
          }

          // Movie
          if (product.movie?.toLowerCase().includes(normalizedTag)) {
            return true
          }

          return false
        }),
      )
    }

    // -----------------------------
    // TRENDING
    // -----------------------------

    if (selectedTrending) {
      result = result.filter((product) => product.trending === true)
    }

    // -----------------------------
    // CATEGORIES
    // -----------------------------

    if (selectedCategories.length > 0) {
      result = result.filter((product) =>
        selectedCategories.includes(product.category),
      )
    }

    // -----------------------------
    // TYPES
    // -----------------------------

    if (selectedTypes.length > 0) {
      result = result.filter((product) => selectedTypes.includes(product.type))
    }

    // -----------------------------
    // SIZES
    // -----------------------------

    if (selectedSizes.length > 0) {
      result = result.filter((product) => {
        const productSizes = Array.isArray(product.sizes) ? product.sizes : []

        return productSizes.some((size) => selectedSizes.includes(size))
      })
    }

    // -----------------------------
    // PRICE
    // -----------------------------

    result = result.filter(
      (product) =>
        product.price >= priceRange[0] && product.price <= priceRange[1],
    )

    // -----------------------------
    // SORT
    // -----------------------------

    switch (sortBy) {
      case 'popular':
        result.sort((a, b) => (b.sold || 0) - (a.sold || 0))
        break

      case 'newest':
        result.sort((a, b) => (b.year || 0) - (a.year || 0))
        break

      case 'price-asc':
        result.sort((a, b) => (a.price || 0) - (b.price || 0))
        break

      case 'price-desc':
        result.sort((a, b) => (b.price || 0) - (a.price || 0))
        break

      case 'rating':
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break

      default:
        break
    }

    return result
  }, [
    search,
    activeTag,
    selectedTrending,
    selectedCategories,
    selectedTypes,
    selectedSizes,
    priceRange,
    sortBy,
  ])

  // -----------------------------
  // SEARCH SUGGESTIONS
  // -----------------------------

  const searchSuggestions = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (query.length < 2) {
      return []
    }

    const matches = []
    const seenMovies = new Set()
    const seenQuotes = new Set()

    products.forEach((product) => {
      const movie = product.movie?.trim() || ''
      const shortQuote = product.shortQuote?.trim() || ''

      // -----------------------------
      // MOVIE SUGGESTION
      // -----------------------------

      if (
        movie &&
        movie.toLowerCase().includes(query) &&
        !seenMovies.has(movie.toLowerCase())
      ) {
        seenMovies.add(movie.toLowerCase())

        matches.push({
          type: 'movie',
          label: movie,
          id: product.id,
        })
      }

      // -----------------------------
      // QUOTE SUGGESTION
      // -----------------------------

      if (
        shortQuote &&
        shortQuote.toLowerCase().includes(query) &&
        !seenQuotes.has(shortQuote.toLowerCase())
      ) {
        seenQuotes.add(shortQuote.toLowerCase())

        matches.push({
          type: 'quote',
          label: shortQuote,
          id: product.id,
        })
      }
    })

    return matches.slice(0, 6)
  }, [search])

  // -----------------------------
  // ACTIVE FILTER COUNT
  // -----------------------------

  const activeFilterCount =
    selectedCategories.length +
    selectedTypes.length +
    selectedSizes.length +
    (selectedTrending ? 1 : 0) +
    activeTag.length +
    (priceRange[0] > 0 || priceRange[1] < 2000 ? 1 : 0)

  // -----------------------------
  // CONTEXT VALUE
  // -----------------------------

  const value = {
    // Search
    search,
    setSearch,
    searchSuggestions,

    // Categories
    selectedCategories,
    toggleCategory,

    // Types
    selectedTypes,
    toggleType,

    // Sizes
    selectedSizes,
    toggleSize,

    // Trending
    selectedTrending,
    toggleTrending,

    // Price
    priceRange,
    setPriceRange,

    // Sort
    sortBy,
    setSortBy,

    // Tags
    activeTag,
    setActiveTag,
    toggleTag,

    // URL filter
    applyUrlFilter,

    // Results
    filteredProducts,

    // Clear
    clearFilters,

    // Count
    activeFilterCount,
  }

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFilter() {
  return useContext(FilterContext)
}
