import React, { useContext, useState } from 'react'
import Sidebar from './Sidebar'
import uploadlogo from '../assets/uploadlogo.jpg';
import axios from 'axios';
import { contextdata } from '../context/ContextApi';
import { toast } from 'react-toastify';
const Add = () => {
  const [image1, setImage1] = useState('');
  const [description, setDescription] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Men');
  //const [subCategory, setSubCategory] = useState('TopWear');
  const [price, setPrice] = useState('')
  const [bestSeller, setBestSeller] = useState(false);
  const [size, setSize] = useState([]);
const {SERVER_URL,product}=useContext(contextdata)
//console.log(product)
  const handleSubmit=async (e)=>{
    e.preventDefault();
  
    try{
            const formdata=new FormData();
     formdata.append("name",name);
     formdata.append("image1",image1);
     formdata.append("description",description);
     formdata.append("category",category);
     //formdata.append("subCategory",subCategory);
     formdata.append("bestSeller",JSON.stringify(bestSeller));
     formdata.append("size",JSON.stringify(size));
     formdata.append('price',price);
    let result=await axios.post(SERVER_URL + '/addproduct',formdata,{withCredentials:true});
   console.log(result.data)
     if(result){
      toast.success("product added successfully",{
        position:"top-right",
        autoClose:true,
        theme:"colored"
      })
       setName('');
   setBestSeller(false);
   setCategory('Men');
   setDescription('');
   //setSubCategory('TopWear');
   setSize([]);
   setPrice('');
   setImage1('');
     }
    }catch(error){
        toast.success("error from add",{
        position:"top-right",
        autoClose:true,
        theme:"colored"
      })
      console.log(error)
    }
  
  }
  return (
    <div className="w-full min-h-[100vh] py-[80px] bg-gray-600 flex" style={{ position: "relative" }}>
      <div className='w-[18%]'>
        <Sidebar />
      </div>

      <div className='w-[82%] min-h-[100vh]  bg-gray-600  px-[40px] py-[30px]'>
        <div>
          <div>
            <h1 className='capitalize text-gray-300 text-4xl text-left font-bold'>product add page</h1>
          </div>
          <div>
            <h2 className='text-2xl text-gray-300 mt-[40px]'>upload images</h2>
          </div>
          <div>
            <form action="" onSubmit={handleSubmit} className='w-[80%] mt-[20px] flex flex-col justify-start gap-[20px]'>
              <div>
                <label htmlFor="image1">
                  <img className='w-[80px] h-[70px] object-cover  overflow-hidden  rounded-xl cursor-pointer transform transition-transform duration-300 hover:scale-110' src={image1?URL.createObjectURL(image1):uploadlogo} alt="" />
                  <input type="file" id='image1' hidden onChange={(e) => setImage1((e.target.files[0]))} />
                </label>

              </div>
              <div className='w-[80%] flex flex-col gap-[10px]'>
                <p className='text-[25px] text-gray-300'>product name</p>
                <input type="text" onChange={(e) => setName(e.target.value)} placeholder='enter name..' className='w-[100%] text-gray-300 h-[40px] border-2 outline-gray-300 border-gray-300 px-[5px] placeholder:text-gray-300 rounded-lg' value={name} />
              </div>
              <div className='w-[80%] flex flex-col gap-[10px]'>
                <p className='text-[25px] text-gray-300'>product description</p>
                <textarea type="text" onChange={(e) => setDescription(e.target.value)} value={description} placeholder='enter description..' className='w-[100%] text-gray-300 h-[100px] py-[5px] border-2  border-gray-300 px-[5px] placeholder:text-gray-300 rounded-lg outline-gray-200' />
              </div>
              <div className='w-[80%] flex justify-start flex-wrap md:flex-nowrap gap-[100px]'>
                <div className='flex justify-center flex-col gap-[15px]'>
                  <p className='text-center text-gray-300 text-2xl'>category</p>
                  <select onChange={(e)=>setCategory(e.target.value)} name="" id="" value={category} className='bg-gray-300 border-3 border-gray-100 outline-gray-400 rounded-lg px-[40px]  py-[8px]'>
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                    <option value="kid">kid</option>
                  </select>
                </div>
                {/* <div className='flex justify-center flex-col gap-[15px]'>
                  <p className='text-center text-gray-300 text-2xl'>subCategory</p>
                  <select onChange={(e)=>setSubCategory(e.target.value)} value={subCategory} name="" id="" className='bg-gray-300 border-3 border-gray-100 outline-gray-400 px-[40px] rounded-lg py-[8px]'>
                    <option value="TopWear">topwear</option>
                    <option value="BottomWear">bottomwear</option>
                    <option value="WinterWear">WinterWear</option>
                  </select>
                </div> */}
              </div>
              <div className='w-[80%] flex flex-col gap-[10px]'>
                <p className='text-[25px] text-gray-300'>product price</p>
                <input type="number" placeholder='enter price..' onChange={(e)=>setPrice(e.target.value)} value={price} className='w-[100%] mt-[10px] text-gray-300 h-[40px]  border-2 outline-gray-300 border-gray-300 px-[5px] placeholder:text-gray-300 rounded-lg' />
              </div>
              <div className='w-[80%] flex flex-col'>
                <p className='text-[25px] text-gray-300'>product size</p>
                <div className='w-[100%] flex flex-wrap justify-start items-center gap-[30px] mt-[30px]'>
                  <div className={`w-[40px] h-[40px] text-black ${size.includes('S') ? "bg-green-400 text-white border-indigo-400" : ""} border-gray-200 border-2 flex justify-center items-center font-semibold cursor-pointer text-xl bg-gray-300 rounded-lg`} onClick={() => setSize((prev) => prev.includes("S") ? prev.filter((ele) => ele !== 'S') : [...prev, "S"])}>S</div>
                  <div className={`w-[40px] rounded-lg h-[40px] border-gray-200 ${size.includes('M') ? "bg-green-400 text-white border-indigo-400" : ""} border-2 flex justify-center items-center cursor-pointer font-semibold text-xl bg-gray-300`} onClick={() => setSize(prev => prev.includes("M") ? prev.filter((ele) => ele !== 'M') : [...prev, "M"])}>M</div>
                  <div className={`w-[40px] rounded-lg h-[40px] border-gray-200 ${size.includes('L') ? "bg-green-400 text-white border-indigo-400" : ""} border-2 flex justify-center items-center cursor-pointer font-semibold text-xl bg-gray-300`} onClick={() => setSize(prev => prev.includes("L") ? prev.filter((ele) => ele !== 'L') : [...prev, "L"])}>L</div>
                  <div className={`w-[40px] rounded-lg h-[40px] border-gray-200 ${size.includes('XL') ? "bg-green-400 text-white border-indigo-400" : ""} border-2 flex justify-center cursor-pointer items-center font-semibold text-xl bg-gray-300`} onClick={() => setSize((prev) => prev.includes("XL") ? prev.filter((ele) => ele !== 'XL') : [...prev, "XL"])}>XL</div>
                </div>
              </div>
              <div className='w-[80%] flex justify-start items-center gap-[20px] mt-[20px]'>
                <input type="checkbox" id='checkbox' className='w-[25px] h-[25px]'  onChange={(e) => setBestSeller(e.target.checked)} />
                <label htmlFor="checkbox" className='capitalize text-xl text-gray-300 font-semibold'>add to bestSeller</label>
              </div>
              <div className='w-[80%] flex justify-start items-center mt-[20px]'>
                    <button className='bg-green-500 px-[30px] py-[10px] text-white font-semibold rounded-lg shadow-gray-500 shadow-lg cursor-pointer'>add product</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Add