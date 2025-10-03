import axios from 'axios';
import React, { useEffect } from 'react'
import { createContext } from 'react';
import { useDispatch } from 'react-redux';
import { setCurrentUser } from '../redux/userSlice';
import { useState } from 'react';

export const contextData=createContext();

const ContextApi = ({children}) => {
  const dispatch=useDispatch()
    const SERVER_URL='http://localhost:3000';
    const [product,setProduct]=useState([]);
    const [search,setSearch]=useState('')
    const fetchcurrentuser=async ()=>{
      try{
          let result=await axios.get(SERVER_URL + '/getcurrentuser',{withCredentials:true})
          console.log(result.data)
          dispatch(setCurrentUser(result.data))
      }catch(error){
         console.log("erro from current user",error);
      }
    }

    useEffect(()=>{
  fetchcurrentuser()
    },[])

    const fetchProduct=async ()=>{
      try{
           let result=await axios(SERVER_URL + '/getproduct',{withCredentials:true});
           setProduct(result.data)
      }catch(error){
        console.log(`error from product: ${error}`)
      }
    }
    useEffect(()=>{
      fetchProduct()
    },[])
    const value={
       SERVER_URL,
       fetchcurrentuser,
       product,
       setProduct,search,setSearch
    }
  return (
    <div>
        <contextData.Provider value={value}>
         {children}
        </contextData.Provider>
    </div>
  )
}

export default ContextApi
