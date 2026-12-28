import './cart.css'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
;
 
// {cart.map((item) => (
//   <p key ={item._id} style={{color:"white"}}> 
//   {item.name} x {item.quanty}</p>
// ))}

export default function OrderPage({cart , setCart}){
   const subtotal = cart.reduce( (sum , item) => sum + item.price* item.qty , 0);
   const handlingCharges = cart.length > 0 ? 50 :0;
   const total = subtotal + handlingCharges;
  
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
          {item.name} 
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Quantity: {item.qty}
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>Price : &#x20B9;{item.price * item.qty}</b></big>
        <Button size="small" onClick={() =>{
          setCart(cart.filter( (product) => {
            product._id != item._id ;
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
                    <Button size="small"><b> Buy </b></Button>
                </div>
            </div>
        </div>
        </>
    )
}