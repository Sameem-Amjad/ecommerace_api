import express from "express";
import { errorHandler } from "../../handlers/error.handlers.js";
import salesControllers from "../../controllers/sales/sales.controller.js";

const salesRouter = express.Router();

salesRouter.get("/get-sales", errorHandler(salesControllers.getSales));

salesRouter.get("/analytics/revenue", errorHandler(salesControllers.getAnalyticsAndRevenue))

export default salesRouter;