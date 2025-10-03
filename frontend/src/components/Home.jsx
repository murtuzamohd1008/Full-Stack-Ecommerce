import React from 'react'
import { IoMdHome } from 'react-icons/io'
import { Link } from 'react-router-dom'
import { HiOutlineCollection } from "react-icons/hi";
import { MdRoundaboutRight } from "react-icons/md";
import { MdOutlineContactPhone } from "react-icons/md";
import Herosection from './Herosection';
import Product from './Product';
import Bottom from './Bottom';
const Home = () => {
  return (
    <div className='relative min-h-[100vh] z-30'>
    
          <Herosection/>
          <Product/>
    </div>
  )
}

export default Home