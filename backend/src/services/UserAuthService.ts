import { inject, injectable } from "tsyringe";
import { IUserAuthService } from "./interface/IUserAuthService";
import UserAuthRepository from "../repositories/UserAuthRepository";
import { ITokenPayload, generateTokens } from "../utils/jwt";


@injectable()
class UserAuthService implements IUserAuthService {
  constructor(@inject("UserAuthRepository") private userAuthRepository: UserAuthRepository) {}

  
}

export default UserAuthService;
