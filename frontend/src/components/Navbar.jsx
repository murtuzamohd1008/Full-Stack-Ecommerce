import React, { useState } from 'react';
import logo from '../assets/logo1.jpg';
import profile from '../assets/profile.jpg';
import { IoMdCart, IoMdSearch } from 'react-icons/io';
import {useSelector} from 'react-redux';
import {useNavigate} from 'react-router-dom';
import axios from 'axios';
import {contextData} from '../contextApi/ContextApi.jsx'
import { useContext } from 'react';
import {useDispatch} from 'react-redux'
import { setCurrentUser } from '../redux/userSlice.js';
function Navbar({showSearch,setShowSearch}) {

  const [logioption,setLoginOption]=useState(false);
  const {currentUser}=useSelector((state)=>state.user);

  const dispatch=useDispatch();
  const navigate=useNavigate();
  const {SERVER_URL,search,setSearch}=useContext(contextData)
 
      const handlelogout=async ()=>{
           try{
                 let result=await axios.get(SERVER_URL + '/logout',{
                  withCredentials:true
                 })
                 dispatch(setCurrentUser(null))
                 navigate('/login')
                 setLoginOption(false)
           }catch(error){
               console.log(error);
           }
             
      }

  return (
    <div className='relative z-50 '>
       <div className='w-[100vw] h-[90px] bg-white shadow-lg px-[4px] md:px-[20px] py-[10px] flex justify-between md:justify-center items-center fixed top-0 left-0 right-0'>
      <div className='w-[20%] flex justify-start items-center gap-[6px] md:gap-[10px] cursor-pointer' onClick={()=>navigate('/')}>
        <img className=' w-[50px] md:w-[70px] cursor-pointer shadow-gray-400 shadow-lg rounded-full' src={logo} alt="" />
        <span className='text-[24px] md:text-[27px] font-bold text-indigo-400 text-shadow-gray '>StyleSphere</span>
      </div>
      <div className='w-[60%] hidden md:flex '>
        <ul className='w-[100%] mx-auto flex justify-center items-center gap-[25px] text-[18px] font-semibold text-blue-500'>
          <div className='relative  group cursor-pointer' onClick={()=>{setShowSearch(false);navigate('/')}}>
            {/* <span className='w-[10px] h-[2px] bg-indigo-400 absolute bottom-[-3px] hover:w-[100%] border-b-'></span> */}
            Home
            <span
              class="absolute left-0 -bottom-1 h-[2px] w-0 bg-indigo-600 transition-all duration-200 group-hover:w-full"
            ></span>
          </div>

          <li className='relative  group cursor-pointer' onClick={()=>{setShowSearch(true); navigate('/collection')}}>

            Collection
            <span className='absolute left-0 -bottom-1 h-[2px] w-0 bg-indigo-600 transition-all duration-200 group-hover:w-full'></span>
          </li>
          <li className='relative  group cursor-pointer' onClick={()=>{setShowSearch(false); navigate('/about')}}>
            About
            <span className='absolute left-0 -bottom-1 h-[2px] w-0 bg-indigo-600 transition-all duration-200 group-hover:w-full'></span>
          </li>
          <li className='relative group cursor-pointer' onClick={()=>{setShowSearch(false); navigate('/contact')}}>
            Contact
            <span className='absolute left-0 -bottom-1 h-[2px] w-0 bg-indigo-600 transition-all duration-200 group-hover:w-full'></span>
          </li>
        </ul>
      </div>
      <div className='w-[40%] md:w-[20%]  flex justify-center items-center gap-[15px] md:gap-[30px]'>
        <div className='bg-gray-800 px-1 py-1 rounded-full flex justify-center items-center cursor-pointer'>
          <IoMdSearch onClick={()=>{setShowSearch(!showSearch);navigate('/collection')}} className='text-2xl text-white shadow-lg shadow-gray-500' />
        </div>
        <div className='relative '>
          {
            currentUser?<span onClick={()=>setLoginOption((prev)=>!prev)} className='w-[50px] h-[50px] px-[10px] py-[7px] rounded-full shadow-lg
               shadow-gray-400 cursor-pointer'>{currentUser.name.slice(0,1)}</span>:
          
          <img onClick={()=>setLoginOption((prev)=>!prev)} className='w-[40px] h-[40px] rounded-full shadow-lg
               shadow-gray-400 cursor-pointer' src={profile} alt="" />}
               <div className={`absolute shadow-md shadow-indigo-500 transition-all duration-300  top-[65px] ${logioption?"right-[-60px] sm:right-[-90px] md:right-[-130px]":"right-[-500px]"}  w-[300px] h-[200px] bg-indigo-300 z-50`}>
                <span onClick={()=>setLoginOption(false)} className='cursor-pointer ml-[90%] mt-[20px] text-xl font-bold text-white'>X</span>
                   <ul className='flex justify-center items-center flex-col mt-[20px] gap-[10px]'>
                    {
                      currentUser && <span className='bg-white px-[10px] py-[5px] rounded-full'>{currentUser.name.slice(0,1)}</span>
                    }
                    {
                      currentUser&&<li className='text-white text-[17px] font-semibold]'>{currentUser.email}</li>
                    }
                    {
                      currentUser?<ul><li className='text-white font-semibold underline underline-offset-4 cursor-pointer' onClick={()=>handlelogout()}>logout</li>
                      <li className='text-white font-semibold underline underline-offset-4 cursor-pointer'>order</li>
                      </ul>: <li  className='text-white font-bold underline underline-offset-4 cursor-pointer' onClick={()=>navigate('/login')}>login</li>
                    }
                      
                   </ul>
               </div>
        </div>
        <div className=' relative'>
          <IoMdCart className='text-2xl cursor-pointer' />
          <span className='absolute top-[-20px] left-[18px] bg-red-600 text-white w-[22px] h-[23px] rounded-full text-center pb-[10px]'>0</span>
        </div>
      </div>
       {
       showSearch &&    <div className='w-[100%] text-center h-[70px] absolute top-[80px] shadow-lg border-2 bg-white '>
 <input type="text" className='w-[90%] bg-white md:w-[50%] h-[70%] rounded-full mt-[9px] px-3 mx-auto outline-none border-1 border-gray-200 shadow-lg' placeholder='search product' value={search} onChange={(e)=>setSearch(e.target.value)} />
    </div>
    }
    </div>
    {/* {
       showSearch &&    <div className='w-[100%] text-center h-[70px] absolute top-[80px] shadow-lg border-2 bg-white '>
 <input type="text" className='w-[90%] md:w-[50%] h-[70%] rounded-full mt-[9px] px-3 mx-auto outline-none border-2 border-gray-400 shadow-lg' placeholder='search product' />
    </div>
    } */}
 
    </div>
   
  )
}

export default Navbar