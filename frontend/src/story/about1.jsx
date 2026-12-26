import coffee from '../assets/coffee.jpg'
import './about1.css';
import Special from './about2';

export default function About(){
    return(<>
    <div className="aboutPAge">
        <div className="heroSec">
            <div className="imge">
               
            </div>
            <div className="para">
            
            <h2 ><big><b><i>Brew & Bloom</i></b></big></h2>
             <br></br>
            <p><i>More than a coffee, it's a feeling.</i></p>
            <p>"At Brew & Bloom, we believe every cup has a story. From freshly brewed coffee to handcrafted treats, we're here to make your everyday moments a little more special."</p>
             <br></br><br></br>
             <h2 ><big>A Little About Us</big></h2>
            <p>Brew & Bloom was created with simple idea -- to bring people together over good coffee, delicious food and meaningful conversation.</p>
            <br></br>
            <h2 ><big>Our Promise</big></h2>
            <p>Every cup is prepared with care, every bite is made to delight, and every visit is an opportunity to create a beautiful moments.</p>

            </div>
        </div>
    </div>
    <Special/>

    </>)
}