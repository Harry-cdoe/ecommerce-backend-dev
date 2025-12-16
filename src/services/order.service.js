import { Order } from "../models/ordder.model.js";

export const createOrder = async (userId, totalAmount) => {
    if (!userId) {
        const error = new Error("User ID is required to create order");
        error.statusCode = 400;
        throw error;
    }

    if (!totalAmount || totalAmount <= 0) {
        const error = new Error("Total amount must be greater than zero");
        error.statusCode = 400;
        throw error;
    }

    return Order.create(
        {
            userId,
            totalAmount,
            status: "Pending"
        }
    )
}

export const OrderService = { createOrder };
