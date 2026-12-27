
import MenuCold from "./menuCold";
import MenuDessert from "./menuDessert";
import MenuHCoff from "./menuHCoff";
import MenuSnacks from "./menuSnacks";
import './menuMain.css';

export default function PageMenu({addToCart}){
    
    return (
        <>
        <div className="menu-body">
         <MenuHCoff addToCart={addToCart} />
         <MenuCold addToCart={addToCart} />
         <MenuSnacks addToCart={addToCart}/>
         <MenuDessert  addToCart={addToCart}/>
         </div>
        </>
    ) 
}