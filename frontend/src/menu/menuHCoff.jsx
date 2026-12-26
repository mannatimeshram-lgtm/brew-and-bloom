import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './menuItem.css';
import { useState } from 'react';

export default function MenuHCoff(){ 
   const [cart , setCart] = useState([]);
 

    return(
        <>
        <div className="coffee"><h3>Hot Beverages</h3></div>
        <div className="menuCard">

{/* 1st card */}
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="espresso"
        height="140"
        image="https://i.pinimg.com/736x/bb/c8/51/bbc8517fef50d8e65a920505a6c63f61.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Espresso
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Rich, bold shot of pure  Italian espresso. Perfectly extracted for maximum flavor and aroma.
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>&#x20B9;149</b></big>
        <Button onClick={ () => setCart ([...cart ,{ 
           id : 1,
           name:"espresso" , 
           value : 149,
           quanty :1,
        }])} size="small"><b>Add to Cart</b></Button>
      </CardActions>
   </Card>


{/* 2nd card */}
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="latte"
        height="140"
        image="https://i.pinimg.com/1200x/66/c8/04/66c804d9832252641327c495da6c7a21.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Latte
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Smooth and creamy latte with perfectly steamed milk. Mild yet flavorful coffee experience.
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>&#x20B9;159</b></big>
        <Button size="small"><b>Add to Cart</b></Button>
      </CardActions>
    </Card>


    {/* 3rd card */}
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="Cappuccino"
        height="140"
        image="https://i.pinimg.com/1200x/ca/9d/69/ca9d690554cce39ce639524e7ab7818d.jpg"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Cappuccino
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Classic Italian Cappuccino with velvety steamed milk and a perfect layer of microfoam.
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>&#x20B9;149</b></big>
        <Button size="small"><b>Add to Cart</b></Button>
      </CardActions>
    </Card>



        </div>
        </>
    )
}