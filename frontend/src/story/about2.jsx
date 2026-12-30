import './about2.css';

export default function Special(){
    return(<>
    <div className="col">
        <h2>What Makes us special?</h2>
        <div id="special">
            <div className="BOXES">
                <img src='https://i.pinimg.com/736x/4d/e4/0c/4de40c8bbd7ca5c9a76587faf386d444.jpg' alt='coffee'></img> 
                <br></br>
                <div>
                    <b><big>Freshly Brewed</big></b>
                    <br></br>
                <p>Quality coffee made fresh with every order. </p>
                </div>
            </div>
            <div className="BOXES">
                 <img src='https://i.pinimg.com/736x/11/c2/10/11c210658074eb3a1a8599243245879d.jpg' alt='snack'></img> 
                <div>
                <b><big>Fresh Bites</big></b>
                <br></br>
                <p>Delicious snacks and treats made to enjoy. </p></div>
            </div>
            <div className="BOXES">
                <img src='https://i.pinimg.com/736x/eb/f3/78/ebf3787db114a93b0ef6828def4707ca.jpg' alt='ambience'></img> 
                <div>
                <b><big>Cozy Ambience</big></b>
                <br></br>
                <p>A comfortable space to relax and connect. </p></div>
            </div>
            <div className="BOXES">
                <img src='https://i.pinimg.com/736x/86/f8/27/86f8277adcb576c84642afe6e2b8d3d7.jpg' alt='love'></img> 
                <div>
                <b><big>Made With Love</big></b>
                <br></br>
                <p>Every little details matters to us. </p></div>
            </div>
        
        </div>
        <h2><i>Good Coffee. Good Mood. Good Moments.</i></h2>
        <div className="experience">
            <div id='img1' className="img"></div>
            <div id='img2' className="img"></div>
            <div id='img3' className="img"></div>
            <div id='img4' className="img"></div>

        </div>
        <div className="visit">
           <h2> <b>Your Next Coffee Break Awaits!</b></h2>
            <br></br><br></br>
            <i>Come for the coffee, stay for the moments&#9829;.</i>
            <br></br><br></br>
            <div className="Menu"><a href='/Menu'>Explore Our Menu</a></div>
            <div className="contact"><a href='/contact'>Contact us</a></div>

        </div>
    </div>
    </>)
}