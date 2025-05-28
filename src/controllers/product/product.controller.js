import { dataResponse } from "../../utils/responses.js";
import productServices from "../../services/product/product.service.js";
const productControllers = {
    async getInventory(req, res) {
        const { limit, page } = req.query;
        const resBody = await productServices.getInventory(page, limit);
        return res.json(
            dataResponse("Success Get Inventory", resBody)
        );
    },

    async addProduct(req, res) {
        const { name, category, price, stock } = req.body;
        const resbody = await productServices.addProduct(name, category, price, stock);
        return res.json(
            dataResponse("Product add successfully", resbody)
        )
    },

    async updateInventoryById(req, res) {
        const { id } = req.params;
        const { stock } = req.body;
        const resBody = await productServices.updateInventoryById(id, stock);
        return res.json(
            dataResponse("Success Update Product By ID", resBody)
        );
    }
}
export default productControllers; 