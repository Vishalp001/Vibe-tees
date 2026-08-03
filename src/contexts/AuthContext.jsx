import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

const MOCK_USER = {
  name: 'Arjun Mehta',
  email: 'arjun.mehta@gmail.com',
  phone: '+91 98765 43210',
  avatar: 'AM',
  orders: [
    {
      id: 'CT2024001',
      date: '28 Nov 2024',
      status: 'delivered',
      items: [{ name: 'Why So Serious', size: 'L', qty: 1, price: 899 }],
      total: 998,
    },
    {
      id: 'CT2024002',
      date: '05 Dec 2024',
      status: 'dispatched',
      items: [
        { name: 'Risk Hai Toh Ishq', size: 'M', qty: 1, price: 799 },
        { name: 'Mirzapur Bhaukal', size: 'XL', qty: 1, price: 849 },
      ],
      total: 1747,
    },
  ],
  addresses: [
    {
      id: 1,
      name: 'Arjun Mehta',
      line1: '42, Connaught Place',
      line2: 'Near Rajiv Chowk Metro',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110001',
      phone: '+91 98765 43210',
      isDefault: true,
    },
  ],
  wishlist: [2, 7, 9],
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState('login')

  const openLogin = useCallback(() => {
    setModalMode('login')
    setIsModalOpen(true)
  }, [])

  const openSignup = useCallback(() => {
    setModalMode('signup')
    setIsModalOpen(true)
  }, [])

  const login = useCallback(() => {
    setUser(MOCK_USER)
    setIsModalOpen(false)
  }, [])

  const logout = useCallback(() => setUser(null), [])

  const toggleWishlist = useCallback(
    (productId) => {
      if (!user) return openLogin()
      setUser((prev) => {
        const wishlist = prev.wishlist.includes(productId)
          ? prev.wishlist.filter((id) => id !== productId)
          : [...prev.wishlist, productId]
        return { ...prev, wishlist }
      })
    },
    [user, openLogin],
  )

  const isWishlisted = useCallback(
    (productId) => {
      return user?.wishlist?.includes(productId) ?? false
    },
    [user],
  )

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isModalOpen,
        setIsModalOpen,
        modalMode,
        setModalMode,
        openLogin,
        openSignup,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
