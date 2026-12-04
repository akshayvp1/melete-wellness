import { inject, injectable } from "tsyringe";
import { IUserAuthService } from "./interface/IUserAuthService";
import UserAuthRepository from "../repositories/UserAuthRepository";

@injectable()
class UserAuthService implements IUserAuthService {
  constructor(
    @inject("UserAuthRepository")
    protected readonly userAuthRepository: UserAuthRepository
  ) {}
}

export default UserAuthService;
