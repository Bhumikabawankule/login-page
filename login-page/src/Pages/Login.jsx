import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

function Login(){
    const[email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const[remember,setRemember]=useState(true);

  const handleSubmit=(e)=>{
    e.preventDefault();
    alert("Login Successfully!");
    console.log({
      email,
      password,
      remember
    });
  };
  return(
    <div className="login">
      <div className="card">
        <h1><b>WELCOME !!</b></h1>
        <form onSubmit={handleSubmit}>
          <div className="form">
            <label>ENTER YOUR EMAIL ADDRESS</label>
            <input type="email"
            placeholder="enter your email here......"
            value={email} 
            onChange={(e)=> setEmail(e.target.value)}
            required />
            </div>
            <div className="form">
             <label>PASSWORD</label>
            <input type="password"
            placeholder="Enter your password"
            value={password} 
            onChange={(e)=> setPassword(e.target.value)}
            required />
            
            <a href="/forget-password" className="forgetpass">Forget Password?</a>
          </div>

          <div className="option">
            <label className="remember">
              <input 
              type="checkbox"
              checked={remember}
              onChange={(e)=>setRemember(e.target.checked)}
              /> Remember me!
            </label>
           
          </div>
          <button type="submit" className="button"> LOGIN</button>
          <p>if you don't have any account <a href="/signup" className="acc"> sign up !</a></p>
        </form>
      </div>
    </div>

  )
}
export default Login;