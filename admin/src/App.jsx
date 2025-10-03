import React, { useContext } from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from './components/Home.jsx'
import Orders from './components/Orders.jsx'
import Lists from './components/Lists.jsx'
import Add from './components/Add.jsx'
import Login from './components/Login.jsx'
import { contextdata } from './context/ContextApi.jsx'
import Navbar from './components/Navbar.jsx'
import { ToastContainer } from 'react-toastify'
const App = () => {
  const {admin,product}=useContext(contextdata);
 
  return <>
  {
    admin&&<Navbar/>
  }
  {
    !admin ?<Login/>:<>

<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/order' element={<Orders/>}/>
  <Route path='/add' element={<Add/>}/>
  <Route path='/login' element={<Login/>}/>
  <Route path='/list' element={<Lists/>}/>
</Routes>
</>
}
<ToastContainer/>
  </>
}

export default App