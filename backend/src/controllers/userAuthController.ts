import { Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { IUserAuthController } from "./interface/IUserAuthController";
import UserAuthService from "../services/UserAuthService";

@injectable()
class UserAuthController implements IUserAuthController {
  constructor(@inject("UserAuthService") private userAuthService: UserAuthService) {}

  GoogleLogin = async (req: Request, res: Response): Promise<void> => {
    try {
      const { credential } = req.body;

      if (!credential) {
        res.status(400).json({ message: "Google credential is required." });
        return;
      }

      const result = await this.userAuthService.GoogleLogin(credential);
      const { user, accessToken, refreshToken } = result;

      // Set refresh token as HTTP-only cookie
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.status(200).json({
        user,
        accessToken,
        message: "Google login successful",
      });
    } catch (error) {
      console.error("Google Login Controller Error:", error);
      res.status(500).json({
        message: "Internal server error during Google authentication",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  };
}

export default UserAuthController;
