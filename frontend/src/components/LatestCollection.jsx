import React, { useContext, useEffect, useState } from 'react'
import { contextData } from '../contextApi/ContextApi'
import Card from './Card.jsx';
const LatestCollection = () => {
    const {product}=useContext(contextData);
    const [collection,setColection]=useState([])
     useEffect(()=>{
        setColection(product.slice(0,6))
     },[product])
    return (
        <div className=' w-[90%] mx-auto lg:w-[85%] lg:mt-[60px]'>
            <div>
                <h1 className='text-center font-bold text-4xl capitalize text-purple-700 mb-[20px]'>latest collection</h1>
                <p className='w-[85%] text-center sm:w-[60%] md:w-[50%] lg:w-[35%]  mx-auto text-[18px] text-gray-400 mt-[30px]'>Discover Our Latest Collection

                    New Season, New Style

                    Fresh Looks You’ll Love

                    Step Into the Season</p>
            </div>
            <div className='w-[90%] sm:w-[80%] md:w-[70%] lg:w-[65%]  mx-auto grid-cols-1 grid sm:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-5 mt-[80px]'>
                    {
                        collection?.map((item)=>(<Card item={item}/>))
                    }
            </div>
        </div>
    )
}

export default LatestCollection