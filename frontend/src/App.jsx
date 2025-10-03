import React from 'react'
import {Routes,Route, Navigate} from 'react-router-dom'
import Home from './components/Home'
import Signup from './components/Signup'
import Login from './components/Login'
import {ToastContainer} from 'react-toastify'
import Navbar from './components/Navbar.jsx'
import About from './components/About.jsx'
import { useSelector } from 'react-redux'
import Contact from './components/Contact.jsx'
import Collection from './components/Collection.jsx'
import Bottom from './components/Bottom.jsx'
import { useState } from 'react'
const App = () => {
const {currentUser,product}=useSelector(state=>state.user);
  const [showSearch,setShowSearch]=useState(false)
console.log(product)
  return <>
  <div className=''>
    {currentUser&& <Navbar showSearch={showSearch} setShowSearch={setShowSearch} />}
   
        <Routes>
        <Route path='/' element={currentUser?<Home/>:<Navigate to='/login'/>}/>
          <Route path='/login' element={!currentUser?<Login/>:<Navigate to='/' />}/>
          <Route path='/signup' element={!currentUser?<Signup/>:<Navigate to='/'/>}/>
          <Route path='/contact' element={currentUser?<Contact/>:<Navigate to='/login'/>}/>
          <Route path='/about' element={currentUser?<About/>:<Navigate to='/login'/>}/>
          <Route path='/collection' element={currentUser?<Collection showSearch={showSearch} />:<Navigate to='/login'/>}/>
        </Routes>
       
        <ToastContainer/>
        <Bottom/>
  </div>

  </>
}

export default App