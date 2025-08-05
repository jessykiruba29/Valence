import React from "react";
import { useState } from "react";
import { useLocation, useNavigate,Link } from "react-router-dom";
import axios from 'axios';
import './login.css';
import { Chats } from "./Chats";


const Login=()=>{
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState("");
    const { setMyId } = Chats();

    const navigate=useNavigate();
    
    const handleLogin=async()=>{
        setError("");
        
        
        if ( !email || !password ) {
        setError("All fields are required.");
        return;
        }
        try{
          const res=await axios.post(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/auth/login`,{email,password},{withCredentials:true});
          Chats.getState().connectSocket();
          if(res.data=="Logged in successfully"){
            const meRes = await axios.get(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/auth/me`, { withCredentials: true });
            setMyId(meRes.data._id);
            navigate('/home');
          }
          else{
            setError("Invalid credentials");
          }

        }
            
        catch(err){
            console.log("login error",err.message);
            setError(err.response?.data?.message);
        }
        


    };


    return (
        <>
            
  <div className="login-page-bg">
    <div className="login">
      <h2 className="title">LOGIN</h2>
      <input
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="enter your email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="enter your password"
      />
      <button className="login-btn" onClick={handleLogin}>SUBMIT</button>
      <Link className="lnk" to="/signup">
        New to Valence? Create your bonds
      </Link>
      {error && <div className="err-msg">{error}</div>}
    </div>
  </div>


        
        
        
        
        
        
        
        
        </>





    );
}


export default Login;


