import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './menuItem.css';

export default function MenuDessert(){
    return(
        <>
        <div className="coffee"><h3>Desserts & Bakery</h3></div>
        <div className="menuCard">

{/* 1st card */}
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="Chocolate Brownie"
        height="140"
        image="https://i.pinimg.com/736x/78/54/2b/78542bed0289e9fe94a0ec7b9f5fcd0c.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Chocolate Brownie 
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          A rich, fudgy, chocolate brownie with a soft centre and an irresistible chocolate flavour.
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
        alt="Blueberry Cheesecake"
        height="140"
        image="https://i.pinimg.com/1200x/14/53/07/1453079c7e60774dd9c7cea2d38fc104.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Blueberry Cheesecake
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Creamy cheesecake on a buttery biscuit base, topped with sweet and tangy blueberry sauce.
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>&#x20B9;199</b></big>
        <Button size="small"><b>Add to Cart</b></Button>
      </CardActions>
    </Card>


    {/* 3rd card */}
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="Chocolate Croissant"
        height="140"
        image="https://i.pinimg.com/736x/67/e0/41/67e0412090a4315e346267341eda8349.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Chocolate Croissant
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
           Flaky, buttery pastry filled with smooth melted chocolate for a perfect sweet bite.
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