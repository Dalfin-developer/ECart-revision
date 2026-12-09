
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Products from './Pages/Products'
import View from './Pages/View'
import Cart from './Pages/Cart'
import Whishlist from './Pages/Whishlist'
import Pnf from './Pages/Pnf'
import Footer from './Components/Footer'

function App() {

  return (
   <>
   
    <Routes>
      <Route path='/' element={<Products/>}/>
      <Route path='/view/:id' element={<View/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/whishList' element={<Whishlist/>}/>
      <Route path='/*' element={<Pnf/>}/>
    </Routes>
    <Footer/>
   </>
  )
}

export default App
