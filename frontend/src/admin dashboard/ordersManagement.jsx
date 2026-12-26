import './management.css';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';


export default function OrdersManagement(){
    return(<>
    <div className="manageOrd">
        <div className="ord-bar">
            <h2>Manage orders</h2>
            <div className="search-bar" ><input placeholder='Search..'></input> </div>
        </div>
        <div className="table-order">
            <div className="customer">
                <div className="customer-id">
                    <Avatar alt="Remy Sharp" src="https://i.pinimg.com/736x/bb/65/bd/bb65bdeab14fcb2e332edcdfae569465.jpg" />
                    <h3>#b2b101</h3>
                </div>
                <div className="items-amount">
                    <ol>
                        <li>Oreo Shake : &#x20B9;189</li>
                        <li>Panner Tikka Sandwich : &#x20B9;179</li>
                        <li>Chocolate Brownie : &#x20B9;129</li>
                    </ol>
                    <h2>Total: &#x20B9;497 </h2>
                </div>
                <div className="status">
                    <Chip label="Served" color="success" />
                    <Button color="white">View</Button>
                </div>
            </div>
             <div className="customer">
                <div className="customer-id">
                     <Avatar alt="Travis Howard" src="https://i.pinimg.com/736x/15/92/fa/1592fa8a7ff693b1b98bac4bd80b9c8c.jpg" />
                     <h3>#b2b201</h3>
                </div>
                <div className="items-amount">
                    <ol>
                        <li>Grilled Veg Sandwich : &#x20B9;129</li>
                        <li> Blueberry CheeseCake : &#x20B9;199</li>
                        <li> Cappuccino : &#x20B9;149 </li>
                    </ol>
                    <h2>Total: &#x20B9;477 </h2>
                </div>
                <div className="status">
                    <Chip label="Preparing" color="primary" />
                    <Button color="white">View</Button>
                </div>
            </div>
             <div className="customer">
                <div className="customer-id">
                    <Avatar alt="Cindy Baker" src="https://i.pinimg.com/736x/9f/90/7a/9f907aaab144323df89cad8906363b53.jpg" />
                    <h3>#b2b301</h3>
                </div>
                <div className="items-amount">
                    <ol>
                        <li>Latte : &#x20B9;159</li>
                        <li>Peri Peri Fries : &#x20B9;129</li>
                        <li>Chocolate Croissant : &#x20B9;129 </li>
                    </ol>
                    <h2>Total: &#x20B9;417 </h2>
                </div>
                <div className="status">
                    <Chip label="Pending" color="warning" />
                    <Button color="white">View</Button>
                </div>
            </div>

        </div>
    </div>
    
    </>)
}