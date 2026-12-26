import { useState } from 'react'
import Login from './loginPage/login'
import MainPage from './mainPage/mainPage'
import PageMenu from './menu/menuMain'
import Footer from './footer/footer'
import CustomerLayout from './CustomerLayout'
import About from './story/about1'
import ContactForm from './contact Page/contactFOrm'
import OrderPage from './order page/cart'
import EmptyCart from './order page/empty'
import RegisterPage from './loginPage/register'
import AdminPage from './admin dashboard/admin'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {

  return (
    <>
   
    <BrowserRouter>
    <Routes>
        <Route element={<CustomerLayout />}>
            <Route path="/" element={<MainPage />} />
            <Route path="/home" element={<MainPage />} />
            <Route path="/menu" element={<PageMenu />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactForm />} />
            <Route path="/orders" element={<OrderPage />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/empty" element={<EmptyCart />} />
    </Routes>
</BrowserRouter>
     </>
  )
}

export default App
