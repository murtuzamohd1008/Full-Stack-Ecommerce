import React from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

const Home = () => {
  return (
    <div className="w-full h-[100vh] py-[80px] bg-gray-600 flex" style={{position:"relative"}}> 
    <div className='w-[18%]'>
              <Sidebar />
    </div>

      <div className='w-[82%]'>

      </div>
    </div>
  )
}

export default Home
