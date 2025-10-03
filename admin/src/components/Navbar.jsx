import React from 'react'
import logo from'../assets/logo1.jpg';
import axios from 'axios';
import { useContext } from 'react';
import { contextdata } from '../context/ContextApi';
import { useNavigate } from 'react-router-dom';
const Navbar = () => {
  const {SERVER_URL}=useContext(contextdata);
  const navigate=useNavigate();
    const handleLogout=async()=>{
        try{
              let result=await axios.get(SERVER_URL + '/adminlogout',{withCredentials:true})
              navigate('/login')

        }catch(error){
            console.log(error)
        }
    } 
  return (
    <div className='w-[100%] h-[80px] bg-white shadow-lg px-[40px] flex justify-between items-center fixed top-0 left-0 right-0 ' style={{position:"fixed",zIndex:9000}}>
        <div className='flex justify-start items-center gap-[1px]  px-4'>
             <img className='w-[70px]' src={logo} alt="" />
             <span className='text-3xl font-bold text-blue-400 backdrop:blur-lg '>StyleSphere</span>
        </div>
        <div>
       <button className='bg-indigo-400 text-white font-semibold px-[20px] cursor-pointer py-[8px] rounded-xl shadow-lg shadow-gray-400' onClick={handleLogout}>logoout</button>
        </div>
    </div>
  )
}

export default Navbar