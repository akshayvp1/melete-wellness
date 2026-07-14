import { Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { IUserController } from "./interface/IUserController";
import UserService from "../services/UserService";

@injectable()
class UserController implements IUserController {
  constructor(@inject("UserService") private userService: UserService) {}

  

  
}
export default UserController;
