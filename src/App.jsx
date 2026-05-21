import { Route, Routes } from 'react-router-dom'
import './App.css'

import Navbar from './components/Navbar'
import Products from './pages/Products'
import Checkout from './pages/Checkout'

export default function App() {
  return (
    <div className="App">
      <Navbar />

      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </div>
  )
}