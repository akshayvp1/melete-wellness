import { inject, injectable } from "tsyringe";
import { IUserAuthService } from "./interface/IUserAuthService";
import { IUser } from "../interfaces/IUser";
import UserAuthRepository from "../repositories/UserAuthRepository";
import { ITokenPayload, generateTokens } from "../utils/jwt";

export interface googleSignInResult {
  user?: IUser;
  accessToken?: string;
  refreshToken?: string;
}

@injectable()
class UserAuthService implements IUserAuthService {
  constructor(@inject("UserAuthRepository") private userAuthRepository: UserAuthRepository) {}

  async GoogleLogin(credential: string): Promise<googleSignInResult> {
    try {
      // First verify the Google credential and get/create user
      const result = await this.userAuthRepository.GoogleLogin(credential);
      const { user } = result;

      if (!user) {
        throw new Error("Failed to authenticate user with Google");
      }

      // Generate tokens for the authenticated user
      const tokenPayload: ITokenPayload = {
        id: user._id!.toString(),
        email: user.email,
        role: user.role || "user", // Default role if not set
      };

      const { accessToken, refreshToken } = generateTokens(tokenPayload);

      return { user, accessToken, refreshToken };
    } catch (error) {
      console.error("Google Sign-In Error:", error);
      throw new Error("Failed to authenticate using Google.");
    }
  }
}

export default UserAuthService;
