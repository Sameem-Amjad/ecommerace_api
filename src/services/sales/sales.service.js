import saleRepositories from "../../repositories/sales/sales.repository.js";
import Product from "../../models/product/product.model.js";
import Sale from "../../models/sales/sales.model.js";
import mongoose from "mongoose";
const saleServices = {
    async getSales(startDate, endDate, product, category) {
        let filter = {};

        if (startDate && endDate) {
            filter.date = {
                $gte: new Date(startDate),
                $lte: new Date(new Date(endDate).setHours(23, 59, 59, 999))
            };
        }

        if (product && category) {
            const products = await Product.find({ category });
            const productIdsInCategory = products.map(p => p._id.toString());

            if (productIdsInCategory.includes(product)) {
                filter.productId = new mongoose.Types.ObjectId(product);
            } else {
                return [];
            }
        } else if (product) {
            filter.productId = new mongoose.Types.ObjectId(product);
        } else if (category) {
            const products = await Product.find({ category });
            if (products.length > 0) {
                filter.productId = { $in: products.map(p => p._id) };
            } else {
                return [];
            }
        }

        const sales = await Sale.find(filter).populate('productId');

        return sales;
    },


    async getAnalyticsAndRevenue(period) {
        const groupBy = {
            daily: { $dateToString: { format: '%Y-%m-%d', date: '$dateAsDate' } },
            weekly: { $isoWeek: '$dateAsDate' },
            monthly: { $dateToString: { format: '%Y-%m', date: '$dateAsDate' } },
            yearly: { $year: '$dateAsDate' }
        };

        const groupField = groupBy[period] || groupBy['daily'];
        const analytics = await saleRepositories.getAnalyticsAndRevenue(groupField);
        return analytics;
    }

}

export default saleServices;