import './footer.css'
import Chip from '@mui/material/Chip';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import EmailIcon from '@mui/icons-material/Email';

export default function Footer(){
    return(
        <>
        <div className="footer">
            <div className="tag">
                <b><big>BREW & BLOOM</big></b>
                {/* <Chip label="EST. 2026" color="#d8c2a5" /> */}
                <br></br>
                Good coffee. Good mood. Good moments.

            </div>
            <hr></hr>
            <div className="explore">
                <div className="tab">
                    <h4>EXPLORE</h4>
                    <a href='/home'>Home</a><br></br>
                    <a  href='/menu'>Our Menu </a><br></br>
                    <a  href='/about'>Our Story </a> <br></br>
                    <a  href='/contact'>Contact</a><br></br>
                </div>
                <div className="visit">
                    <h4>VISIT US</h4>
                    Monday-Sunday<br></br>
                    9.00 AM - 10.00 PM<br></br>
                    Your City, India
                </div>
            </div>
             <hr></hr>
            <div className="contactFoot">
                <h4>LET'S STAY CONNECTED</h4>
                Follow us for coffee, desserts and little everyday moments.
                <div className="icon">
                    <div className="insta"><a href='https://www.instagram.com/'><InstagramIcon /></a></div>
                    <div className="face"><a href='https://www.facebook.com/'><FacebookIcon /></a></div>
                    <div className="mail"><a href='https://www.gmail.com/'><EmailIcon /></a></div>
                </div>

            </div>
             <hr></hr>
            <div className="copy">
                &#169;2026 Brew & Bloom . All rights reserved.
                <br></br><br></br>
                <small>BREWED WITH LOVE &#9825;</small>
            </div>
        </div>
        </>
    )
}