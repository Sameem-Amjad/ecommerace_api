import { dataResponse } from "../../utils/responses.js";
import saleServices from "../../services/sales/sales.service.js";

const salesControllers = {
    async getSales(req, res) {
        const { startDate, endDate, product, category } = req.query;
        const resBody = await saleServices.getSales(startDate, endDate, product, category);
        return res.json(
            dataResponse("Success Get Sales", resBody)
        );
    },
    async getAnalyticsAndRevenue(req, res) {
        const { period = 'daily' } = req.query;
        const resBody = await saleServices.getAnalyticsAndRevenue(period);
        return res.json(
            dataResponse("Successfully get analytics and revenue", resBody)
        );
    }
}
export default salesControllers;