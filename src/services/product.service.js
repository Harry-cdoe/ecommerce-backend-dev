import { Product } from "../models/product.model.js";

export const createProduct = async (data) => {
    if (!data?.name) {
        throw new Error("Product name is required");
    }

    if (typeof data.price !== "number" || data.price < 0) {
        throw new Error("Product price must be positive number");
    }

    return Product.create(data);
};

export const getAllProducts = async () => {
    return Product.findAll({
        where: { isDeleted: false },
        order: [["createdAt", "DESC"]],
    });
};
