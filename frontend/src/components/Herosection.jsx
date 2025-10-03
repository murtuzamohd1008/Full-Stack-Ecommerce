import React from 'react'
import banner from '../assets/men/banner.jpg'
import {motion} from 'framer-motion'
const Herosection = () => {
  return (
    <div className='w-[100%] h-[80vh] py-[90px] mt-[20px] lg:mt-[30px] overflow-hidden mb-0'> 
      <div className='w-[100%] h-[100%] relative '>
        <motion.div initial={{opacity:0,x:-50}} animate={{opacity:1,x:0}}  transition={{ duration: 1, ease: "easeOut" }} className='w-[98%] sm:w-[85%] md:w-[80%] lg:w-[70%] h-[80%] lg:h-[70vh] mx-auto py-[50px] '>
          <img className='w-[100%] shadow-lg shadow-gray-500 rounded-lg h-[90%]' src={banner} alt="" />
          <div className='absolute lg:top-[35%] md:top-[15%] sm:top-[15%] top-[20%] sm:left-[10%] md:left-[13%] lg:left-[20%] left-[2%]'>
            <h1 className='font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl text-blue-700 '>Biggest Sale of the Season!</h1>
            <h2 className='text-[15px] md:text-[16px] lg:text-xl font-semibold mt-[5px] text-blue-700'>Fresh Styles Just Dropped Upgrade Your<br /> Workspace Today </h2>
            {/* <h3 className='text-[13px] lg:text-[16px] mt-[5px] lg:mt-[20px] leading-5 text-gray text-blue-700'>Up to 50% off on all electronics.

              Free shipping <br/> on orders over ₹999.

              Limited stock<br/>  grab yours before it’s gone!</h3> */}
              <div className='mt-[20px] '>
                    <button className='bg-purple-600 shadow-gray-700  py-[7px] px-[20px] lg:py-[10px] lg:px-[35px] text-white font-semibold rounded-lg shadow-lg shadow-'>shop now</button>
              </div>
             
          </div>
        </motion.div>

      </div>
    </div>
  )
}

export default Herosection