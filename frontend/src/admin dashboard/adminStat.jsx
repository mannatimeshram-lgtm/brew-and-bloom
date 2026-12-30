import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import GroupsIcon from '@mui/icons-material/Groups';
import './admin.css';


export default function AdminStat(){
    return(
        <>
        <div className="pro-containers">
            
            <div className="stat">
               <ShoppingBasketIcon/> &nbsp;&nbsp;&nbsp;<small>Today</small>  
                <br></br>
               <big><b>128</b></big>
               <h4>Total Orders</h4> 
            </div>
            <div className="stat">
                <big><b>&#x20B9;</b></big><br></br>
                <big><b>&#x20B9;24,500</b></big>
                <h4>Revenue</h4>
            </div>
            
            
            <div className="stat">
                <GroupsIcon/>
                <br></br>
                <big><b>86</b></big>
                <h4>Customers</h4>
            </div>
            <div className="stat">
                <LocalCafeIcon/>
                <br></br>
                <big><b>18</b></big>
                <h4>Menu Items</h4>
            </div>
        </div>
        </>
    )
}