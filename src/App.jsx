import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Components/templates/Header'
import AddProduct from './Components/Product/AddProduct'
import ViewProduct from './Components/Product/ViewProduct'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import EditProduct from './Components/Product/EditProduct'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      
      <Header></Header>

      <Routes>
      <Route path='addproduct' element={<AddProduct></AddProduct>}></Route>
      <Route path='viewproduct' element={<ViewProduct></ViewProduct>}></Route>
      <Route path='editproduct/:id' element={<EditProduct></EditProduct>}></Route>
      </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App
