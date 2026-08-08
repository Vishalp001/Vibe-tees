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
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [sortBy, setSortBy] = useState('popular')
  const [activeTag, setActiveTag] = useState([])

  const toggleTag = useCallback((tag) => {
    setActiveTag((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    )
  }, [])

  const toggleCategory = useCallback((cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    )
  }, [])

  const toggleType = useCallback((type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    )
  }, [])

  const toggleSize = useCallback((size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    )
  }, [])

  const clearFilters = useCallback(() => {
    setSelectedCategories([])
    setSelectedTypes([])
    setSelectedSizes([])
    setPriceRange([0, 2000])
    setSortBy('popular')
    setActiveTag([])
    setSearch('')
  }, [])

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.movie.toLowerCase().includes(q) ||
          p.shortQuote.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q)),
      )
    }

    if (activeTag.length > 0) {
      result = result.filter((p) =>
        activeTag?.some((tag) => {
          const normalized = tag.toLowerCase().replace(/\s+/g, '-')

          return (
            p.tags.some((t) => t.includes(normalized)) ||
            p.movie.toLowerCase().includes(tag.toLowerCase())
          )
        }),
      )
    }

    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category))
    }

    if (selectedTypes.length > 0) {
      result = result.filter((p) => selectedTypes.includes(p.type))
    }

    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s)),
      )
    }

    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1],
    )

    switch (sortBy) {
      case 'popular':
        result.sort((a, b) => b.sold - a.sold)
        break
      case 'newest':
        result.sort((a, b) => b.year - a.year)
        break
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
    }

    return result
  }, [
    search,
    activeTag,
    selectedCategories,
    selectedTypes,
    selectedSizes,
    priceRange,
    sortBy,
  ])

  const searchSuggestions = useMemo(() => {
    if (!search || search.length < 2) return []
    const q = search.toLowerCase()
    const matches = []
    const seen = new Set()
    products.forEach((p) => {
      if (p.movie.toLowerCase().includes(q) && !seen.has(p.movie)) {
        seen.add(p.movie)
        matches.push({ type: 'movie', label: p.movie, id: p.id })
      }
      if (p.shortQuote.toLowerCase().includes(q)) {
        matches.push({ type: 'quote', label: p.shortQuote, id: p.id })
      }
    })
    return matches.slice(0, 5)
  }, [search])

  const activeFilterCount =
    selectedCategories.length +
    selectedTypes.length +
    selectedSizes.length +
    activeTag.length +
    (priceRange[0] > 0 || priceRange[1] < 2000 ? 1 : 0)

  return (
    <FilterContext.Provider
      value={{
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
        filteredProducts,
        searchSuggestions,
        clearFilters,
        activeFilterCount,
      }}
    >
      {children}
    </FilterContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFilter() {
  return useContext(FilterContext)
}
