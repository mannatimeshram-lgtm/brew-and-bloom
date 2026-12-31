import './management.css';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import { useEffect, useState } from 'react';


export default function OrdersManagement(){
    const [orderManage , setOrderManage] = useState([]);

    useEffect( () => {
        const manageOrd = async () =>{
            try{
                const response = await fetch("http://localhost:8080/api/orders");
                const data = await response.json();
                setOrderManage(data);
            } catch (err) {
                console.log(err);
                alert("Cannot fetch orders data");
            }
        }
        manageOrd();
    }, []);

    const markServed = async (id) =>{
        try {
            const response = await fetch(`http://localhost:8080/api/orders/${id}` , {
                method:"PATCH",
            });
            if( response.ok){
                setOrderManage ( orderManage.map( (order) => order._id === id ? {...order , status: "Served"} : order));        
            };
        } catch (err) {
            console.log(err);
            alert("Not marked as Served!");
        }
    }

    return(<>
    <div className="manageOrd">
        <div className="ord-bar">
            <h2>Manage orders</h2>
            <div className="search-bar" ><input placeholder='Search..'></input> </div>
        </div>
<div className="table-order">
    {orderManage.map( (order) => ( 
            <div className="customer" key={order._id}>
                <div className="customer-id">
                    <Avatar alt={order.name} src="https://i.pinimg.com/736x/bb/65/bd/bb65bdeab14fcb2e332edcdfae569465.jpg" />
                    <h3>{order._id.slice(-5)}</h3>
                </div>
                <div className="items-amount">
                    <ol>
                        {order.items.map ( (item) => (
                            <li key={item._id}>
                                {item.name} x {item.qty} : &#x20B9; {item.price * item.qty}
                            </li>
                        ))}
                    </ol>
                    <h2>Total: &#x20B9; {order.total}</h2>
                </div>
                <div className="status">
                    <Chip label={order.status} sx={{
                        backgroundColor: order.status == "Pending" ? "#ed6c02" : "#2e7d32",
                        fontWeight: "bold",
                        color: "white"
                    }}/>
                    {order.status === "Pending" && ( 
                         <Button color="white" onClick={ () => {markServed(order._id)}}>Mark as Served</Button>
                    )}
                    <Button color="white">View</Button>
                </div>
            </div>
        ))}
        </div>
    </div>
    
    </>)
}