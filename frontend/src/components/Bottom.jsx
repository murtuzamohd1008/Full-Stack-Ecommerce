import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MdRoundaboutRight } from 'react-icons/md'
import { HiOutlineCollection } from 'react-icons/hi'
import {IoMdHome} from 'react-icons/io'
import { MdOutlineContactPhone} from 'react-icons/md'
const Bottom = () => {
  const navigate=useNavigate()
  return (
    <div>
         <div className='fixed bottom-0 left-0 right-0 md:hidden z-[50]'>
                <ul className='flex justify-around items-center bg-indigo-300 text-black shadow-lg shadow-slate-600 font-semibold text-[21px] py-[15px]'>
                 <Link to='/' className='flex justify-center items-center flex-col cursor-pointer '>
                 <IoMdHome size={33}/>
                 <span> Home</span>
                 </Link>
                  <Link to='/collection'  className='flex justify-center items-center flex-col cursor-pointer'>
                  <HiOutlineCollection size={33}/>
                  <span>Collections</span>
                  </Link>
                   <Link to='/about' className='flex justify-center items-center flex-col cursor-pointer'>
                   < MdRoundaboutRight size={33}/>
                   <span>About</span>
                   </Link>
                    <Link to='/contact' className='flex justify-center items-center flex-col cursor-pointer'>
                    < MdOutlineContactPhone size={33} />
                    <span>Contact</span>
                    </Link>
                </ul>
              </div>
    </div>
  )
}

export default Bottom