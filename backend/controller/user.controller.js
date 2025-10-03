import { User } from "../model/auth.model.js";

export const getCurrentUser=async (req,res)=>{
     try{
          const id=req.userId;
         // console.log("current userid:",id)
          const currentuser=await User.findById(id).select("-password");
          if(!currentuser){
               return res.status(400).json({message:"current user does not exist"})
          }
          return res.status(200).json(currentuser)

     }catch(error){
                 return res.status(500).json({message:`error fron current user,${error}`})
                 console.log(`error from currentuser ${error}`)
     }
}



export const getadminInfo=async (req,res)=>{
     try{
           let adminEmail=req.adminEmail;
           if(!adminEmail){
               return res.status(400).json({message:"admin is not found"});
           }
           return res.status(201).json({
          email:adminEmail,
          role:"admin",
           })
     }catch(error){
  return res.status(500).json({message:"internal server error"});
     }
}

