import { Outlet } from "react-router-dom";
import Navbar from "./mainPage/navbar";
import Footer from "./footer/footer";


export default function CustomerLayout(){
    return(<>
    <Navbar/>
     <Outlet/> {/* //places  where currrent page appears */}
    <Footer/>
    </>)
}