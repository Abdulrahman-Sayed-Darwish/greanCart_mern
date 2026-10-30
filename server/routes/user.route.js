import express from "express";
import {
  isAuth,
  login,
  logout,
  register,
} from "../controllers/user.controller.js";
import authUser from "../middleware/authUser.js";
const userRouter = express.Router();
userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.post("/logout", authUser, logout);
userRouter.get("/is-auth", authUser, isAuth); // 6,41

export default userRouter;
