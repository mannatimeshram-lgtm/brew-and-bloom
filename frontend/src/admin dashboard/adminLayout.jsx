import './admin.css';
import {Link, Outlet} from "react-router-dom";
import coffee from '../assets/coffee.jpg'
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import GroupsIcon from '@mui/icons-material/Groups';
import LogoutIcon from '@mui/icons-material/Logout';

export default function AdminLayout () {
    return (
        <>
            <div className="page">
               <div className="left-Side">
                       <h2><img id="logo" src={coffee} alt="logo"></img><i>Brew & Bloom</i></h2>
                       <br></br>
                       <small>ADMIN PANEL</small>
                       <br></br>
                      <div className="opt"><DashboardIcon/> <Link to="/admin">Dashboard</Link></div>
                      <div className="opt"><Link to="/admin/orders"><ShoppingBasketIcon/>Orders</Link></div>
                      <div className="opt"><Link to="/admin/menu"> <LocalCafeIcon/> Manage Menu</Link></div>
                      <div className="opt"> <Link to="/admin/customer"> <GroupsIcon/>Customer</Link></div>
                      <div className="opt"><Link to="/"> <LogoutIcon/> Log out</Link></div>
                   </div>
            <div className="Admin-Portal">
                <h2>Welcome back, Admin!</h2>
                <Outlet/>
            </div>
        </div>
        </>
    )
}