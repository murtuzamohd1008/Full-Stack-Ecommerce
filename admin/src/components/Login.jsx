import React from 'react'


import { useState } from 'react'
import logo from '../assets/logo1.jpg'

import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { IoMdEyeOff } from "react-icons/io";
import axios from 'axios'
import { useContext } from 'react'

import { toast } from 'react-toastify'
import { contextdata } from '../context/ContextApi'




const Login = () => {
    const navigate = useNavigate();
    const [hide, setHide] = useState(false)
    //const {SERVER_URL,fetchcurrentuser}=useContext(contextData);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const {SERVER_URL, fetchadmin}=useContext(contextdata)



    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            let response = await axios.post(SERVER_URL + '/adminlogin', {email,password}, {withCredentials: true});
         
              
            if (response) {
                fetchadmin()
                navigate('/')
                toast.success("user login successfully",{
                    position: "top-right",
                    autoClose: true,
                    theme: 'colored'
                })
            }
            setEmail('');
            setPassword('')
        } catch (error) {
            toast.error("error", {
                position: 'top-right',
                autoCloset: true,
                theme: 'colored'
            })
            console.log('error ftom login:', error)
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
                initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}
            >
                <h1 className='text-center font-bold text-4xl text-blue-400 mb-[50px]'>welcome to styleSphere</h1>

                {/* <motion.h2 
                 initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.9}}
                 className='text-indigo-300 text-[18px] font-semibold mb-[20px] capitalize'>welcome to the styleSphere</motion.h2> */}
                <div className='w-[90%] py-[30px] lg:w-[35%] h-[500px] bg-white rounded-2xl shadow-gray-400 shadow-xl'>
                    <motion.h1 className='text-indigo-400 text-[30px] capitalize font-semibold text-center '

                    >
                        admin Login page</motion.h1>
                    <form onSubmit={handleLogin} autoComplete='off' className='flex justify-center items-center flex-col'>

                        <div className='w-[80%] flex justify-center items-center flex-col mt-[100px] gap-[20px] relative'>
                            {/* <input type="text" placeholder='enter name' className='w-[100%] border-2 border-gray-200 rounded-full py-[8px] outline-none px-[10px] font-semibold' />  */}
                            <input onChange={(e) => setEmail(e.target.value)} name='email' autoComplete='off' type="text" placeholder='enter email' className='w-[100%] border-2 border-gray-200 rounded-full py-[8px] outline-none px-[10px] font-semibold' />
                            <input required onChange={(e) => setPassword(e.target.value)} name='password' type={hide ? 'text' : 'password'} autoComplete='new-password' placeholder='enter password' className='w-[100%] border-2 border-gray-200 rounded-full py-[8px] outline-none px-[10px] font-semibold bg-white' />

                            {
                                !hide ? <MdOutlineRemoveRedEye onClick={() => setHide(true)} className='absolute top-[43%] right-[5%] cursor-pointer text-xl' /> : <IoMdEyeOff onClick={() => setHide(false)} className='absolute top-[43%] right-[5%] cursor-pointer text-xl' />
                            }



                            <button className='w-[100%] border-2 border-gray-200 rounded-full py-[8px] outline-none px-[10px] font-semibold bg-indigo-400 text-white text-[18px]'>login</button>
                        </div>

                    </form>

                </div>
            </motion.div>
        </motion.div>

    )
}

export default Login