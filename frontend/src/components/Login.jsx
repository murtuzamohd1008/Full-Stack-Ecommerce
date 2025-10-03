import React from 'react'
import  { useState } from 'react'
import logo from '../assets/logo1.jpg'
import google from '../assets/google.jpg'
import {motion} from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { IoMdEyeOff } from "react-icons/io";
import axios from 'axios'
import { useContext } from 'react'
import { contextData } from '../contextApi/ContextApi.jsx'
import {toast} from 'react-toastify'
import { auth,googleProvider } from '../firebase.js';
import { signInWithPopup } from 'firebase/auth'

import { setCurrentUser } from '../redux/userSlice.js'

const Login = () => {
     const navigate=useNavigate();
    const [hide,setHide]=useState(false)
  const {SERVER_URL,fetchcurrentuser}=useContext(contextData);
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  
  const handlegooglelogin=async (name,email)=>{
    
     try{
           let response=await axios.post(SERVER_URL + '/googleauth',{name,email},{withCredentials:true})
           fetchcurrentuser()
         if(response.data){
          //getcurrentuser();
          navigate("/")
        //  setCurrentUser(response.data)
          toast.success("user login with google successfully",{
               position:'top-right',
               autoClose:true,
               theme:'colored'
          })
         }

     }catch(error){
          toast.error(error.response.data.message,{
                 position:'top-right',
               autoClose:true,
               theme:'colored'
          })
       console.log(error)
     }
  }

  const handleloginwithgoogle=async (e)=>{
       e.preventDefault();
       try{
           let result=await signInWithPopup(auth,googleProvider);
         let name=result.user.displayName;
         let email=result.user.email

        await handlegooglelogin(name,email)

       }catch(error){
         console.log(error)
       }
  }
    const handleLogin=async (e)=>{
      e.preventDefault();
      try{
           let response=await axios.post(SERVER_URL + '/login',{email,password},{withCredentials:true});
          // fetchcurrentuser()
          if(response.data){
               console.log(response.data)
                 fetchcurrentuser()
                //setCurrentUser(response.data)
                 navigate('/')
                 toast.success("user login successfully",{
                           position:"top-right",
                           autoClose:true,
                           theme:'colored'
                       })
          }
           setEmail('');
           setPassword('')
      }catch(error){
        
          toast.error(error.response.data.message,{
               position:'top-right',
               autoCloset:true,
               theme:'colored'


          })
           console.log('error ftom login:',error)
      }
    }
  return (
    
    <motion.div
  
     className='w-full h-[100vh] bg-slate-100'>
            <motion.div
               initial={{ opacity: 0 }}     
    animate={{ opacity: 1 }}       
    transition={{ duration: 0.8 }}  

             className='flex items-center justify-start px-[30px] py-[10px] gap-[10px]'>
                <img className='w-[60px] h-[60px] rounded-full' src={logo} alt="" />
                <span className='font-bold text-[26px] text-indigo-400'>StyleSphere</span>
            </motion.div>
            <motion.div className='w-full flex flex-col justify-center items-center'
            initial={{opacity:0,y:50}} animate={{opacity:1,y:0}} transition={{duration:0.9}}
            >
                <motion.h1 className='text-indigo-400 text-[30px] capitalize font-semibold pb-[20px] '
                   
      >
                Login page</motion.h1>
                {/* <motion.h2 
                 initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.9}}
                 className='text-indigo-300 text-[18px] font-semibold mb-[20px] capitalize'>welcome to the styleSphere</motion.h2> */}
                <div className='w-[90%] py-[30px] lg:w-[35%] h-[500px] bg-white rounded-2xl shadow-gray-400 shadow-xl'>
                       <form onSubmit={handleLogin} autoComplete='off' className='flex justify-center items-center flex-col'>
                            <div className='w-[80%] mx-auto border-2 border-gray-200 flex justify-center items-center py-[8px] gap-[5px] text-[18px] rounded-full cursor-pointer ' onClick={handleloginwithgoogle}>
                                <img className='w-[45px]' src={google} alt="" /> create account with google
                            </div>
                            <div className='w-[80%] mx-auto flex justify-center items-center gap-[10px] mt-[10px]'>
                                   <div className='w-[40%] h-[2px] bg-gray-200'></div>OR<div className='w-[40%] h-[2px] bg-gray-200'></div>
                            </div>
                            <div className='w-[80%] flex justify-center items-center flex-col mt-[100px] gap-[20px] relative'>
                                    {/* <input type="text" placeholder='enter name' className='w-[100%] border-2 border-gray-200 rounded-full py-[8px] outline-none px-[10px] font-semibold' />  */}
                                    <input onChange={(e)=>setEmail(e.target.value)} name='email' autoComplete='off' type="text" placeholder='enter email' className='w-[100%] border-2 border-gray-200 rounded-full py-[8px] outline-none px-[10px] font-semibold' />
                                     <input required onChange={(e)=>setPassword(e.target.value)} name='password' type={hide?'text':'password'} autoComplete='new-password' placeholder='enter password' className='w-[100%] border-2 border-gray-200 rounded-full py-[8px] outline-none px-[10px] font-semibold bg-white' />
                                   
                                             {
                                        !hide?<MdOutlineRemoveRedEye onClick={()=>setHide(true)} className='absolute top-[43%] right-[5%] cursor-pointer text-xl'/>:<IoMdEyeOff onClick={()=>setHide(false)} className='absolute top-[43%] right-[5%] cursor-pointer text-xl'/>
                                             }
                                 
                                    
                                     
                                     <button className='w-[100%] border-2 border-gray-200 rounded-full py-[8px] outline-none px-[10px] font-semibold bg-indigo-400 text-white text-[18px]'>login</button>
                            </div>
                           
                       </form>
                       <p className='text-center mt-[14px] text-[18px] font-semibold'>dont't have any account? <span className='text-indigo-400 cursor-pointer' onClick={()=>navigate('/signup')}>signup</span></p>
                </div>
            </motion.div>
    </motion.div>
  
  )
}

export default Login