import express from "express";
import { container } from "tsyringe";
import UserAuthController from "../controllers/userAuthController";
import AdminAuthController from "../controllers/adminAuthController";
import { userAuthenticate } from "../middlewares/adminAuth";
import UserController from "../controllers/userController";

const user = express.Router();

const adminAuthController = container.resolve(AdminAuthController);
const userAuthController = container.resolve(UserAuthController);
const userController = container.resolve(UserController);

user.get("/front-counsellors", userController.frontGetCounsellors);
user.post("/google-login", userAuthController.GoogleLogin);
user.get("/check", userAuthenticate, adminAuthController.Check);
user.post("/contact-us", adminAuthController.contactUs);
user.post("/logout", adminAuthController.logout);
user.get("/getEmployeeById/:id", userController.getEmployeeById);

export default user;
