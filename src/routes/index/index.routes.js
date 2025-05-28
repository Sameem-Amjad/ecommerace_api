import express from "express";
import { errorHandler } from "../../handlers/error.handlers.js";
import indexController from "../../controllers/index/index.controller.js";

const indexRouter = express.Router();
indexRouter.get('/',
    errorHandler(indexController.index));

export default indexRouter;
