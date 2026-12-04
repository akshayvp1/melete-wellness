import { inject, injectable } from "tsyringe";
import { IUserAuthController } from "./interface/IUserAuthController";
import UserAuthService from "../services/UserAuthService";

@injectable()
class UserAuthController implements IUserAuthController {
  constructor(
    @inject("UserAuthService")
    protected readonly userAuthService: UserAuthService
  ) {}
}

export default UserAuthController;
