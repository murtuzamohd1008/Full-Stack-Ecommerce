import React from 'react'
import Sidebar from './Sidebar'
import { useState } from 'react'
import { useContext } from 'react'
import { contextdata } from '../context/ContextApi'
import axios from 'axios'
import { PiColumnsPlusLeft } from 'react-icons/pi'
import { useEffect } from 'react'

import { TiDeleteOutline } from "react-icons/ti";
const Lists = () => {
  const { SERVER_URL } = useContext(contextdata);
  //console.log(SERVER_URL)
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      let response = await axios.get(SERVER_URL + '/getproduct', { withCredentials: true });
      console.log(response.data);
      setData(response.data)
      
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const hadleDelete=async (id)=>{
  try{
       let response=await axios.post(`${SERVER_URL}/removeproduct/${id}`,{},{withCredentials:true});
       console.log(response)
       if(response.data){
             fetchData()
       }
  }catch(error){
      console.log(error)
  }
  }
  return (
    <div className="w-full min-h-[100vh] py-[80px] bg-gray-800 flex" style={{ position: "relative" }}>
      <div className='w-[18%]'>
        <Sidebar />
      </div>

      <div className='w-[82%] min-h-[100vh] bg-gray-800  px-[30px] py-[20px]'>
        <h1 className='text-4xl font-bold text-gray-300'> product list</h1>
        <div className='w-[80%] flex justify-start flex-col items-center mt-[50px] gap-[20px]'>
          {
            data?.map((product, index) => {
              return <div key={index} className='w-[100%] relative h-[150px] border-2 border-gray-300 rounded-lg bg-gray-600 flex justify-start gap-[20px]'>
                <div className='w-[20%] h-[100%] object-cover rounded-lg p-[5px]'>
                  <img className='w-[100%] h-[100%] rounded-lg tran transition-transform duration-200 hover:scale-105' src={product.image1} alt="" />
                </div>
                <div className='flex justify-start gap-[10px] flex-col py-[20px]'>
                  <p className='text-[18px] font-semibold text-gray-300'>{product.name}</p>
                  <p  className='text-[17px] font-semibold text-gray-300'>{product.category}</p>
                  <p className='text-[17px] text-gray-300 font-bold'>&#8377; {product.price}</p>
                  <div className='absolute right-[10px] top-[50%]'>
                     <TiDeleteOutline onClick={()=>hadleDelete(product._id)} size={25} className='text-indigo-300 cursor-pointer'/>
                  </div>
                </div>
              </div>
            })
          }
        </div>
      </div>
    </div>
  )
}

export default Lists