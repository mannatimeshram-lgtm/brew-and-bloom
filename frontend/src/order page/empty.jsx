
import './empty.css'

export default function EmptyCart(){
    return(
        <>
        <div className="emptyCart">
            <div className="cartImg"> </div>
            <h2>Oops! Your cart is looking a little empty.</h2>
            <button>Explore Our Menu</button>
        </div>
        </>
    )
}
