import React from 'react'
import { IoIosAdd, IoMdList } from 'react-icons/io'
import { TiTick } from "react-icons/ti";
import { PiListBulletsFill } from "react-icons/pi";
import { useNavigate } from 'react-router-dom';
const Sidebar = () => {
  const navigate=useNavigate()
  return (
    <div className='w-[18%] min-h-[100vh] fixed top-[80px] left-0 shadow-lg  bg-gray-800 border-r-2 '>
        <div className='w-[100%] flex justify-center flex-col py-[40px] gap-[20px] text-white z-50'>
          <div className='w-[80%] mx-auto py-[4px] flex justify-center items-center gap-1 border-2 hover:bg-gray-500 bg-gray-600 border-gray-400 cursor-pointer rounded-md capitalize'onClick={()=>navigate('/add')}>
            <IoIosAdd size={20} className='border-2 border-gray-400 rounded-full'/>
            <span>add product</span>
          </div>
          <div className='w-[80%] mx-auto py-[4px] flex justify-center items-center gap-2 border-2  hover:bg-gray-500  bg-gray-600 border-gray-400 cursor-pointer rounded-md capitalize' onClick={()=>navigate('/list')}>
            < PiListBulletsFill size={20} className='border-2 border-gray-400 rounded-full'/>
            <span>product  list</span>
          </div>
          <div className='w-[80%] mx-auto py-[4px] flex justify-center items-center gap-2 border-2  hover:bg-gray-500 bg-gray-600 border-gray-400 cursor-pointer rounded-md capitalize' onClick={()=>navigate('/order')}>
            <TiTick size={20} className='border-2 border-gray-400 rounded-full '/>
            <span>view Orders</span>
          </div>
        </div>
    </div>
  )
}

export default Sidebar