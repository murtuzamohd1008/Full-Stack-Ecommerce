import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { contextData } from '../contextApi/ContextApi'
import Card from './Card';
const Bestcollection = () => {
  const {product}=useContext(contextData);
const [bestcollection,setBestCollection]=useState([]);
useEffect(()=>{
  if(product){
    let filter=product.filter((item)=>item.bestSeller)
    setBestCollection(filter)
  }
},[product])

  return (
    <div className='mt-[60px]'>
   
      <h1 className='text-center font-bold text-4xl text-purple-700 '>Best Seller</h1>
      <p className='w-[85%] sm:w-[70%] md:w-[50%] lg:w-[30%] mx-auto mt-5 text-center text-gray-400'>here we have best collections that is in trending now adays people are buying from my very quickly</p>
      <div className='w-[85%] sm:w-[80%] md:w-[70%] lg:w-[70%] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-[80px] gap-[30px]'>
        {
          bestcollection.slice(0,4).map((item)=><Card item={item} />)
        }
      </div>
    </div>
  )
}

export default Bestcollection