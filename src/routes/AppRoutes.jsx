import { Route, Routes } from 'react-router-dom'
// import Login from '../pages/Login'
// import Orders from '../pages/Orders'
// import Checkout from '../pages/Checkout'
// import OrderConfirmation from '../pages/OrderConfirmation'
import Home from '../pages/Home'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      {/* <Route path='/login' element={<Login />} />
      <Route path='/order/:id' element={<OrderConfirmation />} />
      <Route path='/orders' element={<Orders />} />
      <Route path='/checkout' element={<Checkout />} /> */}
    </Routes>
  )
}

export default AppRoutes
