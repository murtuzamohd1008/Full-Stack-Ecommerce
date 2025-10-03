import { User } from "../model/auth.model.js";
import bcrypt from 'bcrypt'
import validator from 'validator';
import { genarateToken, generateAdminToken } from "../config/token.js";
export const signup=async (req,res)=>{
   try{
         const {name,email,password}=req.body;
          if(!name || !email || !password){
            return res.status(401).json({
                message:"fill entries correctly"
            })
            }
            else if(!validator.isEmail(email)){
                return res.status(401).json({message:"invalid email format"})
            }
            else if(password.length<6){
                return res.status(404).json({message:"password must be at least 6 char"})
            }
         const existingUser=await User.findOne({email:email});
            if(existingUser){
                return res.status(401).json({message:"user already exist"})
            }
   const hashPassword=await bcrypt.hash(password,10)
          const newUser=await User.create({
               name:name,
               email:email,
               password:hashPassword
          })

          let token=await genarateToken(newUser._id);
          res.cookie("token",token,{
            httpOnly:true,
            secure:true,
            sameSite:"Strict",
            maxAge:7*24*60*60*1000

          })
          return res.status(201).json(
            {
                message:"user registerd successfully",
                 user:newUser
            }
        );
   }catch(error){
         console.log(error.message);
   }
}

export const login=async (req,res)=>{
    try{
          const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({message:"fill entrie correctly"});
    }
    let existingUser=await User.findOne({email});
    if(!existingUser){
        return res.status(400).json({message:"user does not exist"})
    }

    let isPasswordMatch=await bcrypt.compare(password,existingUser.password);
    if(!isPasswordMatch){
        return res.status(400).json({message:"password is incorrect"});
    }
    let token=await genarateToken(existingUser._id);
    res.cookie("token",token,{
        httpOnly:true,
        secure:true,
        sameSite:"Strict",
        maxAge:7*24*60*60*1000
    })
    return res.status(201).json({
        message:"user login successfully",
        user:existingUser
    })
    }catch(error){
       console.log(error.message)
    }
    
}

export const googleAuth=async (req,res)=>{
    try{
          const {name,email}=req.body;
          if(!validator.isEmail(email)){
            return res.status(401).json({message:"invalid email"})
          }
          let user=await User.findOne({email});
          if(!user){
            user=await User.create({name,email})
          }
          let token=await genarateToken(user._id);
          res.cookie("token",token,{
            httpOnly:true,
            secure:true,
            sameSite:"Strict",
            maxAge:7*24*60*60*1000
          })

          return res.status(201).json(user)
    }catch(error){
          console.log(error.message)
    }
}

export const logout=async (req,res)=>{
    try{
          res.clearCookie("token")
          return res.status(201).json({message:"user logOut successfully"})
    }catch(error){
          return res.status(500).json({message:`logOut error:${error.message}`})
    }
}

export const adminLogin=async (req,res)=>{
       try{
           const {email,password}=req.body;
           console.log('adimn email:',email)
            console.log('admin pass',password)
             
            console.log('env admin',process.env.ADMIN_PASSWORD)

            console.log('ENV EMAIL',process.env.ADMIN_EMAIL)
           if(!email || !password){
            return res.status(400).json({message:"fill the entries"})
           }
           if(email.trim()===process.env.ADMIN_EMAIL.trim() && password.trim()===process.env.ADMIN_PASSWORD.trim()){
            
            let adminToken=await generateAdminToken(email);
            res.cookie("adminToken",adminToken,{
                httpOnly:true,
                secure:false,
                sameSite:"Strict",
                maxAge:7*24*60*60*1000
            })

            return res.status(200).json(adminToken)
           }
           return res.status(400).json({message:"invalid credentials"})
       }catch(error){
            console.log('error from admin login',error.message)
            return res.status(500).json(error)
       }
}

export const adminlogout=async (req,res)=>{
     try{
          res.clearCookie("adminToken");
          return res.status(201).json({message:"admin logout successfully"});
     }catch(error){
  return res.statu(500).json({message:`admin logout error:${error}`})
     }
}