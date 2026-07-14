import express from "express";
import { container } from "tsyringe";
import UserAuthController from "../controllers/userAuthController";
import { userAuthenticate } from "../middlewares/adminAuth";
import UserController from "../controllers/userController";

const user = express.Router();

const userAuthController = container.resolve(UserAuthController);
const userController = container.resolve(UserController);



export default user;
