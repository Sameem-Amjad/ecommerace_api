import express from "express";
import {
    assignHTTPError,
    errorResponder,
    invalidPathHandler,
} from "../../middlewares/error.middlewares.js";
import indexRouter from "../index/index.routes.js";
import productRouter from "../product/product.route.js";
import salesRouter from "../sales/sales.routes.js";

const router = express.Router();

router.use("/", indexRouter);

router.use("/product", productRouter);

router.use("/sales", salesRouter);


router.use(assignHTTPError);
router.use(errorResponder);
router.use(invalidPathHandler);

export default router;
