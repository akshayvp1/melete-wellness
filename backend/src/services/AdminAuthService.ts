import { inject, injectable } from "tsyringe";
import { ITokenPayload, generateTokens, verifyRefreshToken } from "../utils/jwt"; // Use verifyRefreshToken from JWT utils
import bcrypt from "bcryptjs";
import { IAdmin } from "../interfaces/IAdmin";
import AdminAuthRepository from "../repositories/AdminAuthRepository";
import { IAdminAuthService } from "./interface/IAdminAuthService";
import { IUser } from "../interfaces/IUser";

const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

if (!JWT_ACCESS_SECRET || !JWT_REFRESH_SECRET) {
  throw new Error("JWT secrets are not defined in .env file");
}

export interface EmployeeData {
  id?: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  bloodGroup: string;
  address: string;
  status: "Active" | "Inactive";
  imageUrl?: string;
  createdAt: Date;
}

interface SignInResult {
  isMatch: boolean;
  message: string;
  accessToken?: string;
  refreshToken?: string;
  user?: Omit<IAdmin, "password">;
}
export interface googleSignInResult {
  user?: IUser;
  accessToken?: string;
  refreshToken?: string;
  // partialUser: boolean;
}

interface RefreshTokenResult {
  success: boolean;
  message: string;
  accessToken?: string;
  refreshToken?: string;
  user?: Omit<IAdmin, "password">;
}

export interface AddCollegeData {
  collegeName: string;
  mobile: string;
  email: string;
  isActive: boolean;
  expiresAt?: Date;
}

export interface UpdateCollegeData {
  collegeName?: string;
  mobile?: string;
  email?: string;
  isActive?: boolean;
  expiresAt?: Date;
}

@injectable()
class AdminAuthService implements IAdminAuthService {
  constructor(@inject("AdminAuthRepository") private adminAuthRepository: AdminAuthRepository) {}

  async signIn(email: string, password: string): Promise<SignInResult> {
    try {
      const user = await this.adminAuthRepository.findByEmail(email);

      if (!user) {
        return { isMatch: false, message: "User not found." };
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return { isMatch: false, message: "Incorrect password." };
      }

      const payload: ITokenPayload = {
        id: user._id.toString(),
        email: user.email,
        role: user.role as "user" | "counsellor" | "admin",
      };

      const { accessToken, refreshToken } = generateTokens(payload);

      // Exclude password from user object
      const { password: _, ...safeUser } = user;

      return {
        isMatch: true,
        message: "Login successful.",
        accessToken,
        refreshToken,
        user: safeUser as Omit<IAdmin, "password">,
      };
    } catch (error) {
      console.error("Error during signIn:", error);
      return { isMatch: false, message: "Internal server error." };
    }
  }

  // New method for refreshing access token
  async refreshAccessToken(refreshToken: string): Promise<RefreshTokenResult> {
    try {
      // Verify refresh token using the utility function
      const decoded = await verifyRefreshToken(refreshToken);

      // Verify user exists in the database
      const user = await this.adminAuthRepository.findByEmail(decoded.email);
      console.log("decoded user", user);

      if (!user) {
        return { success: false, message: "User not found." };
      }

      // Verify user ID and role match
      if (user._id.toString() !== decoded.id || user.role !== decoded.role) {
        return { success: false, message: "Invalid token payload." };
      }

      // Generate new tokens
      const payload: ITokenPayload = {
        id: user._id.toString(),
        email: user.email,
        role: user.role as "user" | "counsellor" | "admin",
      };

      const { accessToken, refreshToken: newRefreshToken } = generateTokens(payload);

      // Exclude password from user object
      const { password: _, ...safeUser } = user;

      return {
        success: true,
        message: "Token refreshed successfully.",
        accessToken,
        refreshToken: newRefreshToken,
        user: safeUser as Omit<IAdmin, "password">,
      };
    } catch (error: any) {
      console.error("Error in refreshAccessToken:", error);
      return {
        success: false,
        message: error.message || "Failed to refresh access token.",
      };
    }
  }

  async Check(email: string): Promise<boolean> {
    try {
      const response = await this.adminAuthRepository.Check(email);
      return response;
    } catch (error: any) {
      console.error("Error in Check service:", error);
      throw new Error("Failed to check email");
    }
  }
  async contactUs(formData: {
    name: string;
    email: string;
    phone: string;
    message: string;
  }): Promise<void> {
    try {
      await this.adminAuthRepository.contactUs(formData);
    } catch (error: any) {
      console.error("Error in contactUs service:", error);
      throw new Error(error.message || "Failed to send contact message");
    }
  }
}
export default AdminAuthService;
