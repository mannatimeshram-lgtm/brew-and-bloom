import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './menuItem.css';

export default function MenuCold(){
    return(
        <>
        <div className="coffee"><h3>Cold Beverages</h3></div>
        <div className="menuCard">

{/* 1st card */}
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="Classic Cold Coffee"
        height="140"
        image="https://i.pinimg.com/1200x/ec/45/ec/ec45ec13e454cb58074d682cb3e191ba.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Classic Cold Coffee 
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Chilled coffee blended with creamy milk and ice for a refreshing cafe favourite.
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>&#x20B9;149</b></big>
        <Button size="small"><b>Add to Cart</b></Button>
      </CardActions>
   </Card>


{/* 2nd card */}
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="Iced Caramel Latte"
        height="140"
        image="https://i.pinimg.com/1200x/ca/44/64/ca4464515ef2212c53eda5beae2f5ed8.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Iced Caramel Latte
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Freshly brewed espresso poured over chilled milk, ice and a sweet caramel swirl.
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>&#x20B9;189</b></big>
        <Button size="small"><b>Add to Cart</b></Button>
      </CardActions>
    </Card>


    {/* 3rd card */}
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="Oreo Shake"
        height="140"
        image="https://i.pinimg.com/736x/89/4a/3b/894a3b0ebe05482cc0ae5f3116c5dad9.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Oreo Shake 
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
           Creamy vanilla ice cream blended with crunchy Oreo cookies and topped with chocolate drizzle.
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>&#x20B9;189</b></big>
        <Button size="small"><b>Add to Cart</b></Button>
      </CardActions>
    </Card>



        </div>
        </>
    )
}