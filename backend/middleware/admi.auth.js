import jwt from 'jsonwebtoken'
export const adminAuth=async (req,res,next)=>{
    try{
         let admintoken=req.cookies.adminToken;
         if(!admintoken){
            return res.status(400).json({message:"admintoken not found"});
         }
         let veryfyAdminToken=await jwt.verify(admintoken,process.env.JWT_SECRET);
         if(!veryfyAdminToken){
            return res.status(400).json({message:"invalid token"})
         }
         req.adminEmail=process.env.ADMIN_EMAIL;
         next()
    }catch(error){
         return res.status(500).json({message:`admin token error :${error}`})
    }
}