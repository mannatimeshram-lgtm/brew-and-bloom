import './cart.css'
import Avatar from '@mui/material/Avatar';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';

export default function OrderPage({cart , setCart}){
   const navigate = useNavigate();
   const subtotal = cart.reduce( (sum , item) => sum + item.price* item.qty , 0);
   const handlingCharges = cart.length > 0 ? 50 :0;
   const total = subtotal + handlingCharges;
  

   const handleBuy = async() => {
    if( !window.confirm(`Place order for ₹ ${total}?`)) return;

    try{
      const response = await fetch("http://localhost:8080/api/orders" , {
                method :"POST",
                headers:{ "Content-Type" : "application/json"},
                body : JSON.stringify({items : cart })
            }
      );

      const data = await response.json();

      if(response.ok){
        alert(data.message);
        setCart([]);     
        navigate("/empty");
      } else {
        alert(data.message || "Ordering issue !");
      }


    } catch (err) {
      console.log(err);
      alert("cannot reach the server!");
    }

   }
    return(
        <>
        <div className="cartOrder">
            <div className="title">
                <h3>Your Order</h3>
                <p><big><i>Your favourites, all in one place.</i></big></p>
            </div>

            <div className="order">
                {cart.map( (item) => (
                        <Card key={item._id} sx={{ maxWidth: 345 }} >

      <CardContent>
        <Typography gutterBottom variant="h5" component="div"> 
          <span>{item.name} <Avatar alt="item" src={item.image} /></span>
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Quantity: {item.qty}
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>Price : &#x20B9;{item.price * item.qty}</b></big>
        <Button size="small" onClick={() =>{
          setCart(cart.filter( (product) => {
            product._id !== item._id ;
          }))
        }}><b>Remove </b></Button>
      </CardActions>
    </Card>
                ))}
            </div>

            <div className="orderSummary">
                <h3>Order summary</h3>
                <div className="cal">
                    subtotal:&#x20B9; {subtotal}
                    <br></br>
                    handling fee:&#x20B9; {handlingCharges}
                    <br></br>
                    Total Amount:&#x20B9; {total}
                    <br></br>
                    <Button onClick={handleBuy} size="small"><b> Buy </b></Button>
                </div>
            </div>
        </div>
        </>
    )
}