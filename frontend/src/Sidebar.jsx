import './home.css';
import { Chats } from './Chats';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SidebarSkel from './SidebarSkel'; 
import axios from 'axios';



const Sidebar = () => {
    const {
        getUsers,
        users,
        setSelectedUser,  
        selectedUser,
        sidebarUsers,
        addtoSide,
        isUsersLoad,
        texted,
        loadSidebarUsers,
        profile,
        getProfile,
    } = Chats();
    const navigate =useNavigate();


    useEffect(() => {
        getUsers();
        loadSidebarUsers();
        getProfile();
    }, []);

   
   

    const[select,setSelect]=useState("");

    const filteredSearch=users.filter((user) => //filter during search
        user.name.toLowerCase().includes(select.toLowerCase())
    ).filter((u) => !sidebarUsers.find((s) => s._id === u._id));


    
    

    if (isUsersLoad) return <SidebarSkel /> ;

    return (
        <>
            <div className="settings">
                <input type="text" placeholder='search for friends' className='frnds' onChange={(e)=>setSelect(e.target.value)} value={select}></input>
                <img className='prof' onClick={()=>{
                    navigate('/update')}} src={profile}/>
            </div>
            {sidebarUsers.map(user => (
        <div key={user._id} className="sidebar-user">
          {user.username}
        </div>
      ))}

            {/*results under searchbar */}
            {select && filteredSearch.length>0 && (
            <>
              <div className="search-results">
                <h4 className="search-title">Search Results</h4>
            

                {filteredSearch.map((user) => (
                    <button
                        key={user._id}
                        onClick={() => {
                            setSelectedUser(user);
                            addtoSide(user);
                            setSelect("")
                        }}
                        className="search-box"
                    >
                        <div className="name-cont">
                            <img src={user.profile} alt={user.name} />
                            <div className="user-info">
                                <span>{user.name}</span>
                                <small className='add-info'>Click to add</small>
                            </div>
                        </div>
                    </button>
                ))}
            </div>
            </>
            )}
           
            {/*sidebar users */}
            <div className="names">
                {sidebarUsers.map((user) => (
                    <button
                        key={user._id}
                        onClick={() => {
                            setSelectedUser(user);
                            addtoSide(user);
                            setSelect("")
                        }}
                        className="name-box"
                    >
                        <div className="name-cont">
                            <img src={user.profile} alt={user.name} />
                            <span>{user.name}</span>
                        </div>
                    </button>
                ))}
            </div>
            
            
        </>
    );
};

export default Sidebar;
