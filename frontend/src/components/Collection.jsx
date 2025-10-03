import React, { useContext, useEffect, useState } from 'react'
import { FaChevronDown, FaChevronRight } from "react-icons/fa";
import { FaChevronUp } from "react-icons/fa";
import Bottom from './Bottom';
import { IoFilterSharp } from "react-icons/io5";
import { contextData } from '../contextApi/ContextApi';
import Card from './Card';
import { RxCross2 } from "react-icons/rx";
const Collection = ({showSearch}) => {

  const { product,search,setSearch } = useContext(contextData)
  console.log(product)
  const [showfilter, setShowFilter] = useState(false);
  const [filterProduct, setFilterProduct] = useState([]);
  const [category, setCategory] = useState([]);
  const [sortType,setSortType]=useState(null);

  const handleCategory = (e) => {
    let   value=e.target.value
    if (category.includes(value)){
      setCategory((prve) => prve.filter((item) => item !==value))
    } else {
      setCategory((prev) => [...prev, value])
    }
   setShowFilter(false)
  }
  console.log(category)
  const handleApply = () => {
    let productCopy = product.slice();
    if(search){
      productCopy=productCopy?.filter((item)=>(item.name.toLowerCase().includes(search.toLowerCase())))
    }
    if (category.length > 0) {
      productCopy = productCopy.filter((item) => category.includes(item.category))
    }
    setFilterProduct(productCopy)
  }

  useEffect(() => {
    setFilterProduct(product);
  }, [product]);

  useEffect(() => {
    handleApply()
  },[category,search])

  const handleSort=()=>{
     let copyFilter=filterProduct.slice();
     switch(sortType){
      case 'high-low':
        setFilterProduct(copyFilter.sort((a,b)=>b.price-a.price));
      break;
      case 'low-high':
        setFilterProduct(copyFilter.sort((a,b)=>a.price-b.price));
        break;
        default:
            handleApply();
            break;
     }
  }

  useEffect(()=>{
    handleSort()
  },[sortType])
  
  return <>
      <div className='w-[100%] flex py-[100px] pb-[100px]'>
        <div className={` w-[100%] md:w-[20%] h-[100vh] bg-gray-400] fixed ${showfilter?"left-0":"left-[-100%]"} transition-all ease-out duration-200  overflow-hidden md:left-0 top-[90px] border-r-2 py-[20px] px-[10px] md:px-[40px] bg-gray-500 z-50`}>
        
          <div className='relative'>
            <RxCross2 onClick={()=>setShowFilter(false)} size={30} className='absolute top-[10px] left-[92%] text-white font-bold cursor-pointer md:hidden'/>
          </div>
                  <h1 className='font-bold text-indigo-400 text-[27px]'>filter</h1>
          <div className='flex justify-start  flex-col gap-[10px] mt-[20px]'>
          
                  <label htmlFor="men" className='text-[17px] font-semibold cursor-pointer text-white'>
                    <input  onChange={
                      handleCategory
                    }  type="checkbox" id='men' className='mr-2 w-3 h-3 scale-150 accent-blue-500 cursor-pointer '  value={'Men'} name='category'/>
                      Men</label>
                     <label htmlFor="women" className='text-[17px] font-semibold cursor-pointer text-white'>
                    <input type="checkbox" id='women'onChange={
                      handleCategory
                    }  className='mr-2   w-3 h-3 scale-150 accent-blue-500 cursor-pointer' value={'women'} name='category'/>
                   Women</label>
                     <label htmlFor="kids" className='text-[17px] font-semibold cursor-pointer text-white'>
                    <input   onChange={
                      handleCategory
                    }  type="checkbox" id='kids'  className='mr-2 w-3 h-3 scale-150 accent-blue-500 cursor-pointer ' value={'kids'} name='category'/>
                    Kids</label>
          </div>
        </div>
     
       
        <div className={`w-[100%] mx-auto min-h-[100vh] ${showSearch?"md:mt-[60px]":""} overflow-y-auto px-[10px] md:ml-[20%] md:py-[20px]`}>
             <div className=' w-[100%]  flex justify-between gap-[20px] md:px-[100px] items-center'>
                  <div className='md:hidden'>
                    <IoFilterSharp onClick={()=>setShowFilter(true)} size={25}/>
                  </div>
                  <h1 className='text-4xl font-bold text-blue-600'>
                    collections
                  </h1>
                  <select name="" id="" onChange={(e)=>setSortType(e.target.value)} className='w-[100px] md:w-[140px] text-[10px] md:text-[16px] border-2 border-blue-500 rounded-md bg-blue-500 text-white  py-[7px] '>
                    <option className='border-2 border-blue-500 text-[10px] mr-2' value="high-low">high-low</option>
                    <option className='border-2 border-blue-500 text-[10px]' value="low-high">low-high</option>
                  </select>
             </div>
             <div className='w-[90%] mx-auto md:w-[80%] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-[15px] gap-x-[15px] mt-[100px]'>
              {
                filterProduct?.map((item)=><Card item={item}/>)
              }
             </div>
        </div>

      </div>
  </>
}

export default Collection