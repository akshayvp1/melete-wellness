import { inject, injectable } from "tsyringe";
import { IUserService } from "./interface/IUserService";
import UserRepository from "../repositories/UserRepository";

@injectable()
class UserService implements IUserService {
  constructor(
    @inject("UserRepository")
    protected readonly userRepository: UserRepository
  ) {}
}

export default UserService;
