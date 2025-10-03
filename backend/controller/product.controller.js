import cloudinaryFunction from "../config/cloudinary.js";
import { Product } from "../model/product.model.js";
export const addProduct=async (req,res)=>{
    try{
      console.log("req.body:",req.body);
      console.log(req.file)
           const {name, description,price,category,size,bestSeller}=req.body;
           console.log(price)
           if(!name || !description || !price || !category || !size){
            console.log("name",name);
            console.log("description",description);
            console.log("price",price);
            console.log("category",category);
         
            console.log("size",size)
            return res.status(400).json({message:"fill entrie"});
           }
           let parsedNmber=Number(price);
           if(!price||isNaN(parsedNmber)){
                 return res.status(400).json({message:'this is not a valid number'})
           }
           let image1=await cloudinaryFunction(req.file.path);
          

           let product=await Product.create({
               name,
              image1,
              description,
              price:parsedNmber,
              category,
              size:JSON.parse(size),
              date:Date.now(),
              bestSeller:JSON.parse(bestSeller),
           })

           return res.status(200).json(product)
    }
    catch(error){
      console.log("errorm from add product",error.message)
        return res.status(500).json({message:`error :${error.message}`})
    };
}

export const getProduct=async (req,res)=>{
  try{
        const products=await Product.find();
        return res.status(200).json(products)
  }catch(error){
    console.log(`error from add peoduct:${error}`);
  return res.status(500).json(error)
  }
}

export const removeProduct=async (req,res)=>{
    try{
         let {id}=req.params;
         let deletedProduct=await Product.findByIdAndDelete(id);
         return res.status(200).json({message:`deleted product is:${deletedProduct}`});
    }catch(error){
  console.log(error)
  return res.status(500).json({message:`removeProduct error:${error}`});
    }
}