import { inject, injectable } from "tsyringe";
import { IAdminAuthRepository } from "./interface/IAdminAuthRepository";
import { IAdmin } from "../interfaces/IAdmin";
import { Model } from "mongoose";
import { IAdminUser } from "../interfaces/IAdminUser";
import { ContactDocument } from "../interfaces/IContact";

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
class AdminAuthRepository implements IAdminAuthRepository {
  private readonly adminModel: Model<IAdmin>;
  private readonly adminUserModel: Model<IAdminUser>;
  private readonly contactModel: Model<ContactDocument>;

  constructor(
    @inject("AdminModel") adminModel: Model<IAdmin>,
    @inject("AdminUserModel") adminUserModel: Model<IAdminUser>,
    @inject("ContactModel") contactModel: Model<ContactDocument>
  ) {
    this.adminModel = adminModel;
    this.adminUserModel = adminUserModel;
    this.contactModel = contactModel;
  }

  async findByEmail(email: string): Promise<IAdmin | null> {
    try {
      return await this.adminModel.findOne({ email });
    } catch (error) {
      console.error("Error finding admin by email:", error);
      return null;
    }
  }

  async findAdminById(id: string): Promise<IAdmin | null> {
    try {
      return await this.adminModel.findById(id).select("-password").lean();
    } catch (error) {
      console.error("Error finding admin by ID:", error);
      return null;
    }
  }

  async Check(email: string): Promise<boolean> {
    try {
      const user = await this.adminUserModel.findOne({ email }).lean();
      return !!user; // returns true if user exists, false otherwise
    } catch (error) {
      console.error("Error in Check repository:", error);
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
      const contactMessage = new this.contactModel(formData);
      await contactMessage.save();
      console.log("Contact message saved successfully");
    } catch (error: any) {
      console.error("Error in contactUs repository:", error);
      throw new Error(error.message || "Failed to send contact message");
    }
  }
}
export default AdminAuthRepository;
