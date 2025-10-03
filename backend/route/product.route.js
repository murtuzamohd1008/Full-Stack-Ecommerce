import express from 'express'

import { multerFunction} from '../middleware/multer.js';
import { addProduct, getProduct, removeProduct } from '../controller/product.controller.js';
import { adminAuth } from '../middleware/admi.auth.js';
export const productRoute=express.Router();
productRoute.post('/addproduct',multerFunction.single("image1"),addProduct);
productRoute.get('/getproduct',getProduct);
productRoute.post('/removeproduct/:id',adminAuth,removeProduct)
