import express from 'express'
import dotenv from 'dotenv'
import { connectdb } from './config/connection.js';
import cors from 'cors'
import cookieParser from 'cookie-parser';
import { authRouter } from './route/auth.router.js';
import { userRouter } from './route/user.route.js';
import { productRoute } from './route/product.route.js';
const app=express();
dotenv.config();
const port =process.env.PORT||4000;

app.use(cors({ 
    origin: ["http://localhost:5174","http://localhost:5176"],
     credentials: true }));
app.use(express.json());
app.use(cookieParser())
app.use(authRouter);
app.use(userRouter);
app.use(productRoute)

  console.log("jwt_secret",process.env.JWT_SECRET)
app.listen(port,async ()=>{
    await connectdb()
    console.log(`sever started at ${port}`)
})


