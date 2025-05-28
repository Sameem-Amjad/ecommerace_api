import express from "express";
import { errorHandler } from "../../handlers/error.handlers.js";
import productControllers from "../../controllers/product/product.controller.js";
const productRouter = express.Router();

productRouter.get('/inventory', errorHandler(productControllers.getInventory));

productRouter.post('/products', errorHandler(productControllers.addProduct));

productRouter.put('/inventory/:id', errorHandler(productControllers.updateInventoryById));

export default productRouter;