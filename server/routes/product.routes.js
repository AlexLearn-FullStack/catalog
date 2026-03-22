import { Router } from "express";
import {
  createProduct, 
  getProducts, getProduct,
  updateProduct, deleteProduct
} from "../controllers/product.controllers.js";


const productRouter = Router()


// Route: 'api/products/'
productRouter.post('/', createProduct)
productRouter.get('/', getProducts)
productRouter.get('/:id', getProduct)
productRouter.patch('/:id', updateProduct)
productRouter.delete('/:id', deleteProduct)


export default productRouter;