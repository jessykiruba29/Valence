import { Chats } from "./Chats";
import Sidebar from "./Sidebar";
import Chat from "./Chat";
import NoChat from "./NoChat";
import { useEffect, useState } from "react";
import './home.css';
import axios from "axios";
const Home=()=>{
    const {selectedUser}=Chats();
    const [profile,setProfile]=useState("");

    useEffect(() => {
    axios.get(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/auth/me`, { withCredentials: true })
    .then((res) => {
      Chats.getState().setMyId(res.data._id);
    })
    .catch((err) => {
      console.error("Failed to fetch user ID:", err.message);
    });
    }, []);

    
 




    return(
        <>
            <div className="container">
                <div className="side">
                    <Sidebar />
                </div>
                <div className="pg">
                    {!selectedUser ? <NoChat /> : <Chat />}
                </div>
            </div>




          
        
        
        
        </>



    );
}
export default Home;