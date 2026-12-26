import { useState } from 'react';
import {useNavigate} from "react-router-dom";
import './login.css';

export default function Login() {
    const navigate = useNavigate();
    const [loginData , setLoginData] = useState({
        email:"",
        password:"",
    });

    const handleChange= (e) =>{
        setLoginData( {
            ...loginData , [e.target.name] :e.target.value
        });
    }

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try{
            const response = await fetch("http://localhost:8080/api/customers/login" , {
                method :"POST",
                headers:{
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify({
                    email : loginData.email,
                    password : loginData.password,
                })
            })
            const data = await response.json();
            if(response.ok){
                console.log(data);
                alert("Account created successfully.");
                navigate("/home");

            } else {
                alert( data.message )
            }
        } catch (err){
             console.log(err);
            alert("Can not reach the server.");
        }

    };
    return (
        <>
        <div className='login-page'>
        <div className="login">
            <div id='blockOne' className='block'>
                <form onSubmit={handleSubmit}>
                    <label for="user"> Username
                        <input type="text" name='email' placeholder="email" value={loginData.email} onChange={handleChange} required></input>
                    </label>
            <br></br>
                    <label for="password"> Password
                        <input type="password" name="password" placeholder="Password" value={loginData.password} onChange={handleChange} required></input>
                    </label>
             <br></br>
                    <button type="login">Login</button>
                </form>
                <div className="extra">
                   <a href='/register'>Don't have an account? Create one.</a>
                </div>
            </div>

            <div  id='blockTwo' className='block'>

            </div>
            
        </div>
        </div>
        </>
    )
};