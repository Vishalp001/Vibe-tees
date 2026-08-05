import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import AccountPage from '../pages/AccountPage'

const AppRoutes = () => {
  return (
    <div className='pt-16'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/account' element={<AccountPage />} />
        {/* <Route path='/order/:id' element={<OrderConfirmation />} /> */}
      </Routes>
    </div>
  )
}

export default AppRoutes
