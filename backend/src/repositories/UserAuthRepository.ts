import { inject, injectable } from "tsyringe";
import { IUserAuthRepository } from "./interface/IUserAuthRepository";
import { Model } from "mongoose";
import { IUser } from "../interfaces/IUser";
import { OAuth2Client } from "google-auth-library";

@injectable()
class UserAuthRepository implements IUserAuthRepository {
  private readonly userModel: Model<IUser>;

  constructor(@inject("UserModel") userModel: Model<IUser>) {
    this.userModel = userModel;
  }

  async GoogleLogin(credential: string): Promise<any> {
    try {
      const client = new OAuth2Client(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID);

      const ticket = await client.verifyIdToken({
        idToken: credential,
        audience: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      });

      const payload = ticket.getPayload();

      if (!payload || !payload.email || !payload.name) {
        throw new Error("Invalid Google credentials.");
      }

      const existingUser = await this.userModel.findOne({ email: payload.email });

      if (existingUser) {
        return { user: existingUser };
      }

      const newUser = new this.userModel({
        name: payload.name,
        email: payload.email,
        profile: payload.picture,
        isActive: true,
      });

      await newUser.save();
      console.log("New user created via Google login");
      return { user: newUser };
    } catch (error) {
      console.error("Google login failed:", error);
      throw error;
    }
  }
}
export default UserAuthRepository;
