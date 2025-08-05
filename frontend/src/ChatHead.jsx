import { Chats } from "./Chats";
import './chatwin.css';

const ChatHead=()=>{
    const{selectedUser}=Chats();



    return (
        <>
            <div className="top">
                <img className="top-img" src={selectedUser.profile}/>
                <h3 className="top-name">{selectedUser.name}</h3>

            </div>
        
        
        
        </>


    );
}
export default ChatHead;