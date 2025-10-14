import { NextFunction, Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { IAdminAuthController } from "./interface/IAdminAuthController";
import AdminAuthService from "../services/AdminAuthService";
import { ITokenPayload } from "../utils/jwt";

@injectable()
class AdminAuthController implements IAdminAuthController {
  constructor(@inject("AdminAuthService") private adminAuthService: AdminAuthService) {}

  signIn = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, password } = req.body;

      const signInResult = await this.adminAuthService.signIn(email, password);

      if (!signInResult.isMatch) {
        res.status(400).json({
          success: false,
          message: signInResult.message || "Incorrect email or password.",
        });
        return;
      }

      const { accessToken, refreshToken, user } = signInResult;

      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.status(200).json({
        success: true,
        accessToken,
        user,
        message: "Login successful.",
      });
    } catch (error) {
      console.error("Error in signIn controller:", error);
      res.status(500).json({ success: false, message: "Internal server error." });
    }
  };

  refreshToken = async (req: Request, res: Response): Promise<void> => {
    try {
      const refreshToken = req.cookies?.refreshToken;
      console.log("Refresh token from cookie:", refreshToken);

      if (!refreshToken) {
        res.status(401).json({ success: false, message: "Refresh token is required" });
        return;
      }

      const result = await this.adminAuthService.refreshAccessToken(refreshToken);

      if (!result.success) {
        res.status(401).json({ success: false, message: result.message });
        return;
      }

      // Set new refresh token in cookie
      res.cookie("refreshToken", result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.status(200).json({
        success: true,
        accessToken: result.accessToken,
        user: result.user,
        message: result.message,
      });
    } catch (error: any) {
      console.error("Error refreshing token:", error);
      res.status(500).json({ success: false, message: error.message || "Internal server error" });
    }
  };

  async checkStatus(req: Request, res: Response): Promise<void> {
    try {
      const user = req.user as ITokenPayload;
      res.status(200).json({ success: true, message: "User status verified", user });
    } catch (error: any) {
      console.error("Error in checkStatus:", error);
      res.status(500).json({ success: false, message: error.message || "Internal server error" });
    }
  }

  adminLogout = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      });
      res.status(200).json({
        message: "User signed out successfully",
      });
    } catch (error) {
      console.log(error);
      next(error);
    }
  };

  logout = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    console.log("logout called");

    try {
      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      });
      res.status(200).json({
        message: "User signed out successfully",
      });
    } catch (error) {
      console.log(error);
      next(error);
    }
  };

  Check = async (req: Request, res: Response): Promise<void> => {
    try {
      const email = req.user?.email;
      console.log(email, "ndhaaa");

      if (!email) {
        res.status(400).json({ success: false, message: "Email is required" });
        return;
      }

      const exists = await this.adminAuthService.Check(email);

      res.status(200).json({
        success: true,
        exists,
        message: exists ? "Email exists in system" : "Email not found",
      });
    } catch (error: any) {
      console.error("Error in Check controller:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  };

  contactUs = async (req: Request, res: Response): Promise<void> => {
    try {
      const { name, email, phone, message } = req.body;
      if (!name || !email || !phone || !message) {
        res.status(400).json({ success: false, message: "All fields are required" });
        return;
      }
      const contactResult = await this.adminAuthService.contactUs({ name, email, phone, message });

      res.status(200).json({
        success: true,
        message: "Contact message sent successfully",
        data: contactResult,
      });
    } catch (error: any) {
      console.error("Error in contactUs controller:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to send contact message",
      });
    }
  };
}

export default AdminAuthController;
