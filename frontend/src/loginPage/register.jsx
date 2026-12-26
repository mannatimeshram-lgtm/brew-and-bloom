import { useState } from 'react';
import './register.css';
import {useNavigate} from "react-router-dom";
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';


export default function RegisterPage(){
     const navigate = useNavigate();
    const [formData , setFormData] = useState( {
        fullName : "",
        userName : "",
        email : "",
        PhoneNo : "",
        Password : "",
        ConfirmPassword : "",
    })

    const handleChange= (e) =>{
        setFormData( {
            ...formData , [e.target.name] :e.target.value
        });
    }
    const handleSubmit = async(e)=>{
        e.preventDefault();

        if(formData.Password != formData.ConfirmPassword){
            alert("Password does not match");
            return;
        }

        try{
            const response = await fetch("http://localhost:8080/api/customers/register" , {
                method :"POST",
                headers:{
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify({
                    name : formData.fullName,
                    email : formData.email,
                    PhoneNo: formData.PhoneNo,
                    password : formData.Password,
                })          
            });

            const data = await response.json();
            if(response.ok){
                console.log(data);
                alert("Account created successfully.");
                navigate("/home");

            } else {
                alert( data.message ||"Registration failed ")
            }
        } catch (err){
            console.log(err);
            alert("cannot submit form.");
        }
    }


    return(
    <>
    <div className="register">
        <div className="registration-form">
            <h2><i>Create Your Account</i> </h2>
            <form onSubmit={handleSubmit}>
            <input name='fullName' type='text' placeholder='Full Name' value={formData.fullName} onChange={handleChange}></input> <br></br><br></br>
            <input name='userName' type='text' placeholder='User Name' value={formData.userName} onChange={handleChange}></input><br></br><br></br>
            <input name='email' type='email' placeholder='user@goog.com' value={formData.email} onChange={handleChange} required></input><br></br><br></br>
            <input name='PhoneNo' type='Mobile Number' placeholder='Number' value={formData.PhoneNo} onChange={handleChange} required></input><br></br><br></br>
            <input name='Password' type='password' placeholder='Password' value={formData.password} onChange={handleChange} required></input><br></br><br></br>
            <input name='ConfirmPassword' type='password' placeholder='Confirm Password' value={formData.confirmPassword} onChange={handleChange}></input><br></br><br></br>
             <button type='submit'> <b>Create Account </b></button>
             </form>
             <br></br><br></br>
             <a href='/login'><u>Already have an account?Login </u></a>
             
        </div>
        

        
    </div>
    </>)
}