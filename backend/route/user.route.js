import express from 'express'
import { getadminInfo, getCurrentUser } from '../controller/user.controller.js';
import {isAuth} from '../middleware/IsAuth.js'
import { adminAuth } from '../middleware/admi.auth.js';
export const userRouter=express.Router();
userRouter.get('/getcurrentuser',isAuth,getCurrentUser);
userRouter.get('/getadmin',adminAuth,getadminInfo);