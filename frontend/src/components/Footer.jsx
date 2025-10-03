import React from 'react'
import logo from '../assets/logo1.jpg'
import { Link } from 'react-router-dom'
const Footer = () => {
    return (
        <div className='w-[100%]  md:h-[40vh] flex flex-col shadow-lg shadow-gray-400  bg-gray-600 mt-[50px] pb-[50px]'>
            <div className=' mx-auto text-center flex justify-center items-center flex-col md:flex-row text-white rounded-lg mt-[100px]  py-[25px] md:py-0 px-[20px] gap-[40px] md:gap-0 md:ml-[60px]'>
                <div className='w-[100%] md:w-[30%] flex justify-start items-center flex-col'>
                    <div className='flex justify-start flex-row gap-2 items-center md:ml-[-230px]'>
                        <img className='w-[50px] rounded-full ' src={logo} alt="" />
                        <h2 className='text-[25px] font-bold'>stylesphere</h2>
                    </div>

                    <p className='text-left'>  we aim to provide our customers with high-quality products at affordable prices.
                        From fashiyableon to electronics, we bring you a wide range of items with fast delivery and secure payments,
                        .</p>
                </div>
                <div className='w-[100%] md:w-[30%] flex justify-center flex-col gap-1'>
                    <h1 className='text-[25px] font-bold'>company</h1>
                    <Link className='hover:underline hover:text-[18px] hover:font-semibold'>Home</Link>
                    <Link className='hover:underline hover:text-[18px] hover:font-semibold'>about</Link>
                    <Link className='hover:underline hover:text-[18px] hover:font-semibold'>Contact</Link>
                    <Link className='hover:underline hover:text-[18px] hover:font-semibold'>collection</Link>
                </div>
                <div className='w-[100%] md:w-[30%] flex justify-center items-center flex-col gap-1'>
                    <h1 className='text-[25px] font-bold'>get in touch</h1>
                    <p>+912345983456</p>
                    <p>contact@gmail.com</p>
                    <p>+918765549865</p>
                    <p>admin@gmail.com</p>
                </div>
            </div>
            <div className="text-left text-white   pt-4">
                <span className="text-sm">
                    Developed by <a href="#" className="text-white font-bold hover:underline">Mohd Murtuza</a>
                </span>
            </div>
        </div>
    )
}

export default Footer