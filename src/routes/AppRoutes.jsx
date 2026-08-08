import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import AccountPage from '../pages/AccountPage'
import CatalogPage from '../pages/CatalogPage'
import ProductDetailPage from '../pages/ProductDetailPage'

const AppRoutes = () => {
  return (
    <div className='pt-16'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/account' element={<AccountPage />} />
        <Route path='/catalog' element={<CatalogPage />} />
        <Route path='/product/:id' element={<ProductDetailPage />} />

        {/* <Route path='/order/:id' element={<OrderConfirmation />} /> */}
      </Routes>
    </div>
  )
}

export default AppRoutes
