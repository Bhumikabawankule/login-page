import { useState } from "react";
import { Link } from "react-router-dom";
import "./Signup.css";

function Signup(){
    const [signupForm , setsignupForm]=useState({
        firstname:"",
        lastName:"",
        email:"",
        phone:"",
        gender:"",
        password:"",
        confirmpassword:""

    });
    const handleChange=(e)=>{
        const{name,value}=e.target;
        setsignupForm({
            ...signupForm,
            [name]:value
        });
    };
    const handleSubmit =(e)=>{
        e.preventDefault();

        if (signupForm.password !== signupForm.confirmpassword){
            alert("Please check your Password!!")
            return;
        }
        alert("Registration form Submitted !")

    };
    return(
        <div className="box">
            <div className="signupcard">
                <h1>Sign Up</h1>
                <p>Create your Account</p>
                <form onSubmit={handleSubmit}>
                    <div className="grid">
                        <input name="firstname" placeholder="First Name"
                        value={signupForm.firstname} onChange={handleChange} required/>

                        <input name="lastname" placeholder="Last Name"
                        value={signupForm.lastName} onChange={handleChange} required/>

                        <input type="email" name="email" placeholder="Email"
                        value={signupForm.email} onChange={handleChange} required/>
                        
                         <select name="gender" value={signupForm.gender}
                            onChange={handleChange} required>
                            <option value="">Gender</option>
                            <option value="Female">Female</option>
                            <option value="Male">Male</option>
                        </select>
                        
                        <input type="tel" name="phone" placeholder="Contact number"
                        value={signupForm.phone} onChange={handleChange} required/>

                         
                        <input type="date" name="dob" placeholder="Contact number"
                        value={signupForm.phone} onChange={handleChange} required/>
                    </div>
                    <label className="terms">
                        <input type="checkbox" required/> 
                        i have read and agree with the terms of services and privacy policy
                    </label>
                    <button type="submit" className="button">SIGN UP</button>
                </form>
            </div>
        </div>
    )
}
export default Signup;