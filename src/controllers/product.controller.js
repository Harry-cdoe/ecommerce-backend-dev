import { createProduct, getAllProducts } from "../services/product.service.js";

export const createProductController = async (req, res, next) => {
    try {
        const product = await createProduct(req.body);
        res.status(201).json(product);
    } catch (error) {
        next(error);
    }
}

export const getProducts = async (req, res, next) => {
    try {
        const products = await getAllProducts();
        res.status(200).json(products);
    } catch (error) {
        next(error);
    }
}