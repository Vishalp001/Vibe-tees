import { createContext, useContext, useState, useCallback } from 'react'

const CartContext = createContext(null)

const VALID_COUPONS = { CULT10: 10, FIRSTORDER: 15, BOLLYWOOD: 12 }

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [appliedCoupon, setAppliedCoupon] = useState(null)

  const addItem = useCallback((product, size, quantity = 1) => {
    setItems((prev) => {
      const key = `${product.id}-${size}`
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i,
        )
      }
      return [...prev, { key, product, size, quantity }]
    })
    setIsDrawerOpen(true)
  }, [])

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((i) => i.key !== key))
  }, [])

  const updateQuantity = useCallback((key, quantity) => {
    if (quantity < 1) return
    setItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, quantity } : i)),
    )
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const totalItems = items?.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = items?.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0,
  )
  const discountPercent = appliedCoupon ? VALID_COUPONS[appliedCoupon.code] : 0
  const discount = appliedCoupon
    ? Math.round((subtotal * discountPercent) / 100)
    : 0
  const shipping = subtotal > 999 ? 0 : 99
  const total = subtotal - discount + shipping

  const applyCoupon = (code) => {
    const disc = VALID_COUPONS[code.toUpperCase()]
    if (disc) {
      setAppliedCoupon({ code: code.toUpperCase(), percent: disc })
      return { success: true, message: `${disc}% off applied!` }
    }
    return { success: false, message: 'Invalid coupon code' }
  }

  const removeCoupon = () => setAppliedCoupon(null)

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        discount,
        shipping,
        total,
        isDrawerOpen,
        setIsDrawerOpen,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  return useContext(CartContext)
}
