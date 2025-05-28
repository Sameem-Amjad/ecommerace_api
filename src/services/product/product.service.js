import Product from "../../models/product/product.model.js";

const productServices = {
    async getInventory(page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [products, total] = await Promise.all([
            Product.find().skip(skip).limit(limit),
            Product.countDocuments()
        ]);
        return {
            products,
            total,
            page,
            pages: Math.ceil(total / limit)
        };
    },

    async addProduct(name, category, price, stock) {
        const product = await Product.create({ name, category, price, stock });
        return product;
    },

    async updateInventoryById(id, stock) {
        const product = await Product.findByIdAndUpdate(id, { stock }, { new: true });
        return product;
    }
}
export default productServices;