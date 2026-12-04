import express from "express";

// User routes go here. Resolve controllers from the tsyringe container when
// adding routes, e.g.:
//   const userController = container.resolve(UserController);
//   user.get("/profile", userAuthenticate, userController.getProfile);
const user = express.Router();

export default user;
