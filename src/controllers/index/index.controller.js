import createHttpError from "http-errors";
import { dataResponse } from "../../utils/responses.js";

const indexController = {
    index(req, res) {
        try {
            res.json(dataResponse("Welcome to Ecommerce API", res));
        } catch (error) {
            throw createHttpError(500, error.message);
        }
    }
}

export default indexController;