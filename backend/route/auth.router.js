import express from 'express';
import { adminLogin, adminlogout, googleAuth, login, logout, signup } from '../controller/auth.controller.js';

export const authRouter=express.Router();
authRouter.post('/signup',signup);
authRouter.post("/login",login);
authRouter.get("/logout",logout);
authRouter.post('/googleauth',googleAuth);
authRouter.post('/adminlogin',adminLogin)
authRouter.get('/adminlogout',adminlogout);