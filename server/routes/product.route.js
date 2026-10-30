import express from "express";
import authSeller from "../middleware/authSeller.js";
import {
  addProduct,
  changeStock,
  productById,
  productList,
} from "../controllers/product.controller.js";
import { upload } from "../configs/multer.js";

const productRouter = express.Router();

productRouter.post("/add", authSeller, upload.array("images", 4), addProduct);
productRouter.get("/list", productList);
productRouter.post("/id", productById);
productRouter.post("/stock", authSeller, changeStock);

export default productRouter;
