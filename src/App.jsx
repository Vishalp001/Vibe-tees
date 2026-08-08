import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import { FilterProvider } from './contexts/FilterContext'
import { CartProvider } from './contexts/CartContext'
import { AuthProvider } from './contexts/AuthContext'
import AuthModal from './components/AuthModal'
import CartDrawer from './components/common/CartDrawer'
import AppRoutes from './routes/AppRoutes'
import Footer from './components/common/Footer'
import ValueSection from './components/common/ValueSection'
import FeaturedProduct from './components/common/FeaturedProduct'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <CartProvider>
          <FilterProvider>
            <Navbar />
            <AppRoutes />
            <FeaturedProduct />
            <ValueSection />
            <Footer />
            <CartDrawer />
            <AuthModal />
          </FilterProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
