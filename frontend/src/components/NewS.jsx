import React from 'react'

const NewS = () => {
    const handleform=(e)=>{
  e.preventDefault()
    }
  return (
    <div className='w-[96%] md:w-[72%] mx-auto h-[30vh] bg-gradient-to-r from-purple-800 to-purple-500 mt-[100px] py-[20px] rounded-lg shadow-lg shadow-gray-400'>
        <h1 className='capitalize text-center font-semibold text-[20px] md:text-[24px] text-white'>subscriibe now and get 20% off</h1>
        <p className='text-center text-white text-[15px] md:text-[18px] mt-[4px]'>subscribe now and enjoy exclusove saving,special deals and early access of new collection</p>
        <form onSubmit={handleform} action="" className='w-[95%] md:w-[80%] mx-auto flex justify-center items-center mt-[35px] '>
            <input type="text" placeholder='enter email' className='w-[80%] md:w-[60%] outline-none h-[40px] bg-white text-purple-500 placeholder:text-purple-500 px-[10px] rounded-tl-full rounded-bl-full shadow-lg shadow-gray-600'/>
            <button className='bg-red-600 text-white h-[40px] px-[10px] font-semibold rounded-tr-full rounded-br-full shadow-lg shadow-gray-600' >subscribe</button>
        </form>
    </div>
  )
}

export default NewS