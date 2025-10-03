
import jwt from 'jsonwebtoken'
export const genarateToken=async(id)=>{
     
    try{

        const token=await jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"7D"})
        return token;
          
    }catch(error){
      console.log("error from token")
    }

    
}

export const generateAdminToken=async(email)=>{
  try{
    const adminToken=await jwt.sign({email},process.env.JWT_SECRET,{expiresIn:"7d"});
    return adminToken;
  }catch(error){
  console.log('eror from then admin token',error)
  }
}