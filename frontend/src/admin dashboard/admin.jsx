import './admin.css';
import coffee from '../assets/coffee.jpg'
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import GroupsIcon from '@mui/icons-material/Groups';
import LogoutIcon from '@mui/icons-material/Logout';
import RecentOrders from './recent-order';
import OrdersManagement from './ordersManagement';
import MenuManage from './MenuManage';
import CustomersPage from './customersPage';

export default function AdminPage(){
    return(<>
    <div className="page">
    <div className="left-Side">
        <h2><img id="logo" src={coffee} alt="logo"></img><i>Brew & Bloom</i></h2>
        <br></br>
        <small>ADMIN PANEL</small>
        <br></br>
       <div className="opt"><DashboardIcon/> <a href='#'> Dashboard</a></div>
       <div className="opt"><a href='#'><ShoppingBasketIcon/>  Orders</a></div>
       <div className="opt"><a href='#'> <LocalCafeIcon/> Manage Menu</a></div>
       <div className="opt"><a href='#'><GroupsIcon/>  Customers</a></div>
       <div className="opt"><a href='#'> <LogoutIcon/> Logout</a></div>
    </div>
    <div className="Admin-Portal">
        <h2>Welcome back, Admin!</h2>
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
        <RecentOrders/>
        <OrdersManagement/>
        <MenuManage/>
        <CustomersPage/> 
    </div>
    </div>
    </>)
}