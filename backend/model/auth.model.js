import mongoose from "mongoose";

const userSchema=new mongoose.Schema({

    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        default:""
    },
   cartData:{
    type:Object,
    default:{}
   }
},{
    timeseries:true,
    minimize:false,
})

export const User=mongoose.model("User",userSchema);