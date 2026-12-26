import './home.css';
import Button from '@mui/material/Button';
import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';
import cafe from '../assets/cafe.jpg'

export default function HomePage(){
    return (
        <>
        <div className='HomeBody'>
        <div className="home">
            <div className="photo">
                <img src={cafe} alt="cafe"></img>
            </div>
            
                <div className='box'>
                    <div className='para1'><h2>
                    Every <i>Cup </i>
                    Feels Like <i>Home</i> ...
                </h2></div>
                  <div className='containt'>
                    Freshly brewed coffee , handcrafted meals ,and a space design for a slow mornings and a meaningful conversation . 
                    <br></br> <br></br>
                    <Button variant="outlined" endIcon={<ArrowCircleRightIcon />} ><a href='/menu'>Explore Menu</a> </Button>
                </div>  
                </div>

            </div>
        </div>
        </>
    )
}