import React from 'react'

const Card = ({item}) => {
  return (
        <div className='h-[330px] px-[20px] lg:py-[10px] border-2 rounded-lg shadow-lg shadow-gray-200 flex flex-col border-gray-200 justify-start transform transition-transform duration-200 hover:scale-105 cursor-pointer'>
                             <div className='w-[80%] overflow-hidden h-[200px] mx-auto'>
                                <img className='w-[100%] h-[100%]  object-fill rounded-sm' src={item.image1} alt="" />
                             </div>
                             <div className='mt-[20px]'>
                                     <p className='text-left text-[19px] font-semibold py-[10px] text-gray-600'>{item.name}</p>
                             <p className='text-left text-[14px]  text-gray-900'>{item.description.slice(0,45)}</p>
                             <p className='text-left font-bold  mt-1'>&#8377;{item.price}</p>
                             </div>
                        
                        </div>
  )
}

export default Card