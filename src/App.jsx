import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import { FilterProvider } from './contexts/FilterContext'
import { CartProvider } from './contexts/CartContext'
import { AuthProvider } from './contexts/AuthContext'
import AppRoutes from './routes/AppRoutes'
import Footer from './components/common/Footer'
import ValueSection from './components/common/ValueSection'
import FeaturedProduct from './components/common/FeaturedProduct'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <FilterProvider>
            <Navbar />
            <AppRoutes />
            <FeaturedProduct />
            <ValueSection />
            <Footer />
          </FilterProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
