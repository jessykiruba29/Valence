import User from "../../backend/src/models/user.model";
import { Chats } from "./Chats";
import ChatHead from "./ChatHead";
import MsgInp from "./MsgInp";
import './chatwin.css';
import { useRef,useEffect } from "react";

const Chat=()=>{
    const {messages,getMessages,isMsgLoad,selectedUser,myId}=Chats();
    const messageEndRef=useRef(null);
    useEffect(()=>{
      if(messageEndRef.current){
      messageEndRef.current.scrollIntoView({behavior:"smooth"});
    }
    },[messages]);
    

    useEffect(() => {
        getMessages(selectedUser._id);
    }, [selectedUser._id,getMessages]);

    
    if(isMsgLoad) return <div className="load">...loading</div>

    
    return(
        <>
        
        <ChatHead/>
         <div className="chat-container">
        <div className="messages-section">
          {messages.map((msg, index) => {
            const isMine = msg.sender?.toString() === myId;

            return (
              <div
                key={index}
                className={`message-bubble ${isMine ? "sent" : "received"}`}
              >
                {msg.text && <p>{msg.text}</p>}
                {msg.image && (
                  <img src={msg.image} alt="sent" className="chat-image" />
                )}
                <div ref={messageEndRef}/>
              </div>
            );
          })}
        </div>
      </div>
        <MsgInp/>
        

        
        
        
        
        
        
        </>




    );
}
export default Chat;