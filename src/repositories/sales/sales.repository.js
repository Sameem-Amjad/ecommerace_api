import Sale from "../../models/sales/sales.model.js";

const saleRepositories = {

    async getAnalyticsAndRevenue(groupField) {
        const analytics = await Sale.aggregate([
            {
                $addFields: {
                    dateAsDate: {
                        $dateFromString: { dateString: '$date' }
                    }
                }
            },
            {
                $group: {
                    _id: groupField,
                    totalRevenue: { $sum: '$totalPrice' },
                    totalSales: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        return analytics;
    }

}

export default saleRepositories;