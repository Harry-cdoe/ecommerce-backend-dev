import { Router } from "express";
import { createProductController, getProducts } from "../controllers/product.controller.js";

const router = Router();

router.post("/", createProductController);
router.get("/", getProducts)

export default router;