import { useState } from 'react';
import { Route,Routes,BrowserRouter } from 'react-router-dom';
import Login from './login';
import Signup from './Signup';
import Profile from './Profile';
import Home from './Home';
function App() {
  

  return (
    <>

      <BrowserRouter>
        <Routes>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/update' element={<Profile/>}/>
          <Route path='/home' element ={<Home/>}/>

        </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
