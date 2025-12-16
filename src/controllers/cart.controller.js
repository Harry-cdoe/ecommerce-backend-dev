import { addToCartService } from "../services/cart.service.js";

export const addToCart = async (req, res, next) => {
    try {
        const { userId } = req.body;
        console.log(userId, "userID");
        

        const cart = await addToCartService(userId);

        res.status(200).json({
            success: true,
            message: "Cart ready",
            data: cart
        });
    } catch (error) {
        next(error); // centrilized error handler
    }
}

