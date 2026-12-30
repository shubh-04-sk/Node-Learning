import { Router } from "express";
import * as authController from "../controller/auth.controller.js";

const authRoute = Router();

authRoute.post("/register", authController.register);

authRoute.post("/login", authController.login);

authRoute.get("/get-me", authController.getMe);

authRoute.get("/refresh-token", authController.refreshToken);

authRoute.get("/logout", authController.logout);

authRoute.get("/logout-all", authController.logoutAll);

export default authRoute;
