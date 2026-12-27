import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './menuItem.css';
import { useState } from 'react';
import { useEffect } from 'react';

export default function MenuSnacks({addToCart}){

  const [items , setItems ] = useState([]);
  
      useEffect( () =>{
        const loadMenu = async () =>{
          try{
            const response = await fetch("http://localhost:8080/api/menu" );
            const data = await response.json();
            const Snacks = data.filter((item) => item.category === "snacks");
            setItems(Snacks);
  
          } catch (err){
            console.log(err);
            alert("Can not load the menu!.")
          }
        }
        loadMenu();
      } , [])
  

    return(
        <>
        <div className="coffee"><h3>Snacks & Sandwich</h3></div>
        <div className="menuCard">

{/* 1st card */}
       {items.map(( item) => ( 
        <Card key={item._id} sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt={item.name}
        height="140"
        image={item.image}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {item.name}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {item.description}
        </Typography>
      </CardContent>
      <CardActions>
        <big><b>&#x20B9;{item.price}</b></big>
        <Button size="small" onClick={ () => addToCart(item)}><b>Add to Cart</b></Button>
      </CardActions>
   </Card>
))}

        </div>
        </>
    )
}