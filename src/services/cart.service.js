import { Cart } from "../models/cart.model.js";

export const addToCartService = async (userId) => {
    if (!userId) {
        const error = new Error("UserId is required.");
        error.statusCode = 400;
        throw error;
    }

    const [cart] = await Cart.findOrCreate({
        where: { userId }
    });

    return cart;
};