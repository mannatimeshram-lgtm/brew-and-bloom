import './navbar.css';
import coffee from '../assets/coffee.jpg'


export default function Navbar(){
    return (
        <>
        <div className="navbar">
           <div className='one'>
             <img id="logo" src={coffee}
             alt="logo"></img>
           </div>
          
            <a href='/home'> Home </a>
                <a href='/Menu'> Menu</a>
               <a href='/About'>About </a>
                <a href='/Contact'> Contact</a>
          
            <div className='third'>
                <button id="orderCart">Orders</button>
                
            </div>
        </div>
        </>
    )
}