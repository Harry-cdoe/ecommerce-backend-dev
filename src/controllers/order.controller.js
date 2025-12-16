import { OrderService } from "../services/order.service.js";

export const createOrder = async (req, res, next) => {
    try {
        // const userId = req.user.userId;
        const { userId, totalAmount } = req.body;

        const order = await OrderService.createOrder(userId, totalAmount);

        res.status(201).json({
            success: true,
            message: "Order Created Successfully!",
            data: order
        });
    } catch (error) {
        next(error);
    }
}