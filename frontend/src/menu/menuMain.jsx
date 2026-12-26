
import MenuCold from "./menuCold";
import MenuDessert from "./menuDessert";
import MenuHCoff from "./menuHCoff";
import MenuSnacks from "./menuSnacks";
import './menuMain.css';

export default function PageMenu({cart , setCart}){
    
    return (
        <>
        <div className="menu-body">
         <MenuHCoff cart={cart} setCart={setCart} />
         <MenuCold cart={cart} setCart={setCart} />
         <MenuSnacks cart={cart} setCart={setCart}/>
         <MenuDessert carcart={cart} setCart={setCart}/>
         </div>
        </>
    )
}