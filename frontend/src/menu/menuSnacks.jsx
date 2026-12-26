import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './menuItem.css';

export default function MenuSnacks(){
    return(
        <>
        <div className="coffee"><h3>Snacks & Sandwich</h3></div>
        <div className="menuCard">

{/* 1st card */}
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="Grilled Veg Sandwich"
        height="140"
        image="https://i.pinimg.com/736x/ad/78/1b/ad781bec9d702a569a67d6e41c7ff362.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Grilled Veg Sandwich 
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Fresh vegetable, creamy spread and melted cheese grilled between golden toasted bread.
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>&#x20B9;129</b></big>
        <Button size="small"><b>Add to Cart</b></Button>
      </CardActions>
   </Card>


{/* 2nd card */}
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="Paneer Tikka Sandwich"
        height="140"
        image="https://i.pinimg.com/736x/5c/a7/3c/5ca73c2466419f9507db6ba75984777b.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Paneer Tikka Sandwich
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Spiced paneer, crunchy vegetables and mint mayo packed into perfectly grilled bread.
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>&#x20B9;179</b></big>
        <Button size="small"><b>Add to Cart</b></Button>
      </CardActions>
    </Card>


    {/* 3rd card */}
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="Peri Peri Fries"
        height="140"
        image="https://i.pinimg.com/736x/42/b5/c6/42b5c6321813adef44ae901d45953718.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Peri Peri Fries
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
           Crispy golden fries tossed in a spicy peri pri seasoning, perfect for a snack cravings.
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>&#x20B9;129</b></big>
        <Button size="small"><b>Add to Cart</b></Button>
      </CardActions>
    </Card>



        </div>
        </>
    )
}