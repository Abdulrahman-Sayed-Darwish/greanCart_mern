import express from "express";
import {
  isSellerAuth,
  logout,
  sellerLogin,
} from "../controllers/seller.controller.js";
import authSeller from "../middleware/authSeller.js";

const sellerRouter = express.Router();

sellerRouter.post("/login", sellerLogin);
sellerRouter.get("/is-auth", authSeller, isSellerAuth);
sellerRouter.post("/logout", authSeller, logout);

export default sellerRouter;
