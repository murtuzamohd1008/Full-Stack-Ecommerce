import React from 'react'
import { GiReturnArrow } from "react-icons/gi";
import { GrSecure } from "react-icons/gr";
import { MdPayments } from "react-icons/md";
const Policy = () => {
    return <>
    <div className='w-[100%] mt-[70px]'>
           <h1 className='text-center text-purple-700 font-bold text-4xl mb-[30px]'>our policies</h1>
        <div className=" w-[85%] md:w-[71%] mx-auto grid md:grid-cols-3 gap-y-[50px] md:gap-6 mt-[80px] md:mt-10">

            <div className="p-6 rounded-2xl bg-gradient-to-t from-pink-500 to-purple-500 text-white shadow-lg text-center transform transition-transform duration-200 ease-out hover:scale-105">
                <div className='flex justify-center mb-[20px] '>
                    <GiReturnArrow size={25} className='' />
                </div>
                <h2 className="text-xl font-semibold mb-2">Easy Returns</h2>
                <p className="text-white">Hassle-free returns within 7 days of delivery. If you don’t love it, send it back easily.</p>
            </div>


            <div className="bg-gradient-to-t from-pink-500 to-purple-500 text-white  p-6 rounded-2xl shadow-lg text-center transform transition-transform duration-200 ease-out hover:scale-105">
                <div className='flex justify-center mb-[20px]'>
                    <GrSecure size={25} />
                </div>
                <h2 className="text-xl font-semibold mb-2">Fast & Secure Delivery</h2>
                <p className="text-white">Get your orders delivered quickly and safely right to your doorstep.</p>
            </div>


            <div className="bg-gradient-to-t from-pink-500 to-purple-500 text-white  p-6 rounded-2xl shadow-lg text-center transform transition-transform duration-200 ease-out hover:scale-105">
                <div className='flex justify-center mb-[20px]'>
                    <MdPayments size={25} />
                </div>
                <h2 className="text-xl font-semibold mb-2">100% Secure Payments</h2>
                <p className="text-white">All transactions are encrypted and safe with trusted payment gateways.</p>
            </div>
        </div>

</div>
    </>
}

export default Policy