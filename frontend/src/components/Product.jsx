import React, { useContext } from 'react'
import LatestCollection from './LatestCollection'
import { useSelector } from 'react-redux'
import { contextData } from '../contextApi/ContextApi'
import Bestcollection from './Bestcollection'
import Policy from './Policy'
import NewS from './NewS'
import Footer from './Footer'
const Product = () => {
  const {product}=useContext(contextData)
 
  return <>
      <div className='w-[100%] min-h-[100vh] mx-auto mb-[50px] lg:mb-0 '>
      <LatestCollection/>
      <Bestcollection/>
      <Policy/>
      <NewS/>
      <Footer/>
      </div>
  </>
   
}

export default Product