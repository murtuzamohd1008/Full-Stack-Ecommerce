import jwt from 'jsonwebtoken'

 export const isAuth=async (req,res,next)=>{
   try{
        let {token}=req.cookies;
        if(!token){
         return res.status(400).json({message:"token not found"});
        }
        let verifyToken=await jwt.verify(token,process.env.JWT_SECRET);
        if(!verifyToken){
         return res.status(400).json({message:"invalid token"})
        }
        req.userId=verifyToken.id
          next()
   }catch(error){
        console.log(error.message)
   }
   }