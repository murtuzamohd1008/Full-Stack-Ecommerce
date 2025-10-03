import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
import axios from 'axios';
export const contextdata=createContext();
export const AppProvider = ({children}) => {
    const SERVER_URL="http://localhost:3000";
   const [admin,setAdmin]=useState(null)
    const fetchadmin=async ()=>{
        try{
              let result=await axios.get(SERVER_URL + '/getadmin',{withCredentials:true});
              setAdmin(result.data)
        }catch(error){
            setAdmin(null)
            console.log("error from grtadmin:",error)
        }
    }

    useEffect(()=>{
       fetchadmin()
    },[])
    const value={
      SERVER_URL,
      admin,
      setAdmin,
      fetchadmin
    }
  return (
    
        <contextdata.Provider value={value}>
            {children}
        </contextdata.Provider>
    
  )
}

