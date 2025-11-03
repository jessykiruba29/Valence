import React from "react";
import { useState,useEffect,useRef } from "react";
import { useLocation, useNavigate,Link } from "react-router-dom";
import axios from 'axios';
import './profile.css';
import { Chats } from "./Chats";

const Profile=()=>{
    
    
    const {getProfile,profile,setProfile,name,email}=Chats();
    const fileInputRef = useRef(null);
    const [error,setError]=useState("");
    

     useEffect(() => {
            const fetch=async()=>{
              await getProfile();
              
            };
            fetch();


        }, []);
    
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
        const maxSize = 5 * 1024 * 1024;

        if (!validTypes.includes(file.type)) {
            alert('Please upload a valid image file (JPEG, PNG, GIF)');
            return;
        }   

        if (file.size > maxSize) {
            alert('Image size should be less than 5MB');
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          setProfile(reader.result);
        };
        reader.readAsDataURL(file);
        
    };


  const triggerFileInput = () => {
    fileInputRef.current.click();
    
  };



    const handleUpdate=async()=>{
        try{
            const res=await axios.put(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/auth/update-profile`,{
                email,profile
            });
            if(res.data.response==="profile updated"){
              setProfile(profile);
              console.log("profile updated ppl");
            }
        
         } catch (err) {
            console.log("profile", err.message);
            setError(err.response?.data?.error || "Server error during profile");
          }
    };

    


    return (
  <div className="update-bg">
    <div className="profile-pag">
      <div className="profile-pic-containe">
        <img
          src={profile}
          alt="Profile"
          className="profile-pi"
        />
        <button className="camera-ico" onClick={triggerFileInput} title="Upload">📷</button>
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden-file-input"
        />
      </div>
      <h3>{name}</h3>
      <button className="upd" onClick={handleUpdate}>Update</button>
      <p className="err-msg">{error}</p>
    </div>
  </div>
);

}
export default Profile;