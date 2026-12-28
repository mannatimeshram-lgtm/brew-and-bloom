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
          
            <a href='/home'> <b> Home</b>  </a>
                <a href='/Menu'> <b>Menu </b></a>
               <a href='/About'> <b>About </b> </a>
                <a href='/Contact'>  <b>Contact </b></a>
          
            <div className='third'>
                <button id="orderCart"><a href='/orders'><b>Order</b></a></button>
                
            </div>
        </div>
        </>
    )
}