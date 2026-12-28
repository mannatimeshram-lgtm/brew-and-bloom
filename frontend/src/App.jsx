import { useEffect, useState } from 'react'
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

    const [cart , setCart] = useState(() => JSON.parse(localStorage.getItem("cart")) || []);

    useEffect ( () => {
        localStorage.setItem("cart" , JSON.stringify(cart));
    }, [cart] );

    const addToCart = (item ) => {
        // find if item already in a cart 
        const presentItem = cart.find((c) => c._id === item._id);

        if(presentItem ){
            setCart( cart.map( (c) => c._id === item._id ? { ...c , qty : c.qty +1 } : c ));
        } else {
            setCart ( [...cart , {...item , qty : 1}]);
        }
    };
      console.log(cart);

  return (
    <>
   
    <BrowserRouter>
    <Routes>
        <Route element={<CustomerLayout />}>
            <Route path="/" element={<MainPage />} />
            <Route path="/home" element={<MainPage  />} />
            <Route path="/menu" element={<PageMenu  addToCart={addToCart}  />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactForm />} />
            <Route path="/orders" element={<OrderPage cart={cart} setCart={setCart}/>} />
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
