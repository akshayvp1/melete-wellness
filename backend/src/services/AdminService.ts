import { inject, injectable } from "tsyringe";
import { IAdminService } from "./interface/IAdminService";
import AdminRepository from "../repositories/AdminRepository";
import { ICounsellor } from "../interfaces/ICounsellor";
import { ICollege } from "../interfaces/ICollege";
import { IAdminUser } from "../interfaces/IAdminUser";
import { IExpertise } from "../interfaces/IExpertise";
// import { IAdmin } from "../interfaces/IAdmin";
// import { IUser } from "../interfaces/IUser";
import { EmployeeId } from "../interfaces/IEmployeeId";

export interface EmployeeData {
  id?: string; // Optional because MongoDB auto-generates it
  name: string;
  email: string;
  phone: string;
  company: string;
  bloodGroup: string;
  address: string;
  status: "Active" | "Inactive";
  imageUrl?: string;
  createdAt: Date; // Will store as Date in DB
}

interface ICounsellorData {
  name: string;
  qualification: string;
  expertise: string[];
  languages: string[];
  counsellingTypes: string[];
  experience: number;
  location: string;
  imageUrl?: string;
  bio: string;
  email: string;
  phone: string;
  specialization: string;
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
class AdminService implements IAdminService {
  constructor(@inject("AdminRepository") private adminRepository: AdminRepository) {}

  async addCounsellor(currentId: string, counsellorData: ICounsellorData): Promise<ICounsellor> {
    try {
      return await this.adminRepository.addCounsellor(currentId, counsellorData);
    } catch (error: any) {
      console.error("Error in addCounsellor service:", error);
      throw new Error(error.message || "Failed to add counsellor");
    }
  }

  async getCounsellors(): Promise<ICounsellor[]> {
    try {
      const counsellors = await this.adminRepository.getCounsellors();
      return counsellors || [];
    } catch (error: any) {
      console.error("Error in getCounsellors service:", error);
      throw new Error(error.message || "Failed to retrieve counsellors.");
    }
  }

  async blockCounsellors(userId: string): Promise<ICounsellor> {
    try {
      const user = await this.adminRepository.findUserById(userId);
      if (!user) {
        throw new Error("User not found");
      }
      const updatedCounsellor = await this.adminRepository.blockCounsellors(userId);
      return updatedCounsellor;
    } catch (error) {
      console.error("Error in blockCounsellors:", error);
      throw new Error("Failed to block counsellor");
    }
  }

  async unBlockCounsellors(userId: string): Promise<ICounsellor> {
    try {
      const user = await this.adminRepository.findUserById(userId);
      if (!user) {
        throw new Error("User not found");
      }
      const updatedCounsellor = await this.adminRepository.unBlockCounsellors(userId);
      return updatedCounsellor;
    } catch (error) {
      console.error("Error in unBlockCounsellors:", error);
      throw new Error("Failed to unblock counsellor");
    }
  }

  async updateCounsellor(
    id: string,
    counsellorData: ICounsellorData & { rating?: number; sessions?: number; isBlocked?: boolean }
  ): Promise<ICounsellor> {
    try {
      const counsellor = await this.adminRepository.findUserById(id);
      if (!counsellor) {
        throw new Error("Counsellor not found");
      }
      return await this.adminRepository.updateCounsellor(id, counsellorData);
    } catch (error: any) {
      console.error("Error in updateCounsellor service:", error);
      throw new Error(error.message || "Failed to update counsellor");
    }
  }

  async addCollegeData(collegeData: AddCollegeData): Promise<ICollege> {
    try {
      const existingCollege = await this.adminRepository.findCollegeByName(collegeData.collegeName);
      if (existingCollege) {
        throw new Error("College with this name already exists");
      }

      const existingEmail = await this.adminRepository.findCollegeByEmail(collegeData.email);
      if (existingEmail) {
        throw new Error("College with this email already exists");
      }

      const newCollege = await this.adminRepository.addCollegeData(collegeData);
      return newCollege;
    } catch (error: any) {
      console.error("Service Error (addCollegeData):", error);
      throw error;
    }
  }

  async UpdateCollegeData(editingId: string, updateData: UpdateCollegeData): Promise<ICollege> {
    try {
      const college = await this.adminRepository.findcollegeById(editingId);
      if (!college) {
        throw new Error("College not found");
      }

      // Check for duplicate name/email only if they're being updated
      if (updateData.collegeName && updateData.collegeName !== college.collegeName) {
        const existingCollege = await this.adminRepository.findCollegeByName(
          updateData.collegeName
        );
        if (existingCollege && existingCollege._id?.toString() !== editingId) {
          throw new Error("College with this name already exists");
        }
      }

      if (updateData.email && updateData.email !== college.email) {
        const existingEmail = await this.adminRepository.findCollegeByEmail(updateData.email);
        if (existingEmail && existingEmail._id?.toString() !== editingId) {
          throw new Error("College with this email already exists");
        }
      }

      return await this.adminRepository.updateCollege(editingId, updateData);
    } catch (error: any) {
      console.error("Error in UpdateCollegeData service:", error);
      throw error;
    }
  }

  async getAllColleges(): Promise<ICollege[]> {
    try {
      const colleges = await this.adminRepository.getAllColleges();
      return colleges || [];
    } catch (error: any) {
      console.error("Error in getAllColleges service:", error);
      throw new Error("Failed to retrieve colleges");
    }
  }

  async getCollegesList(): Promise<ICollege[]> {
    try {
      const colleges = await this.adminRepository.getCollegesList();
      return colleges || [];
    } catch (error: any) {
      console.error("Error in getAllColleges service:", error);
      throw new Error("Failed to retrieve colleges");
    }
  }

  async createUser(userData: IAdminUser): Promise<IAdminUser> {
    try {
      const existingEmail = await this.adminRepository.findUserByEmail(userData.email);
      if (existingEmail) {
        throw new Error("College with this email already exists");
      }

      const newUser = await this.adminRepository.createUser(userData);
      return newUser;
    } catch (error: any) {
      console.error("Service Error (addCollegeData):", error);
      throw error;
    }
  }

  async updateAdminUser(userId: string, updateData: IAdminUser): Promise<IAdminUser> {
    try {
      const user = await this.adminRepository.findAdminUserById(userId);
      if (!user) {
        throw new Error("user not found");
      }

      return await this.adminRepository.updateAdminUser(userId, updateData);
    } catch (error: any) {
      console.error("Error in UpdateCollegeData service:", error);
      throw error;
    }
  }

  async getUsersList(): Promise<IAdminUser[]> {
    try {
      const users = await this.adminRepository.getUsersList();
      return users || [];
    } catch (error: any) {
      console.error("Error in getAllColleges service:", error);
      throw new Error("Failed to retrieve colleges");
    }
  }

  async getExpertise(): Promise<IExpertise[]> {
    try {
      const expertises = await this.adminRepository.getExpertise();
      return expertises || [];
    } catch (error: any) {
      console.error("Error in expertise service:", error);
      throw new Error("Failed to retrieve expertise");
    }
  }
  async addExpertise(expertiseData: IExpertise): Promise<IExpertise> {
    try {
      const name = expertiseData.name;
      const existingexpertise = await this.adminRepository.findExpertiseByName(name);
      if (existingexpertise) {
        throw new Error("expertise already exists");
      }
      const expertise = await this.adminRepository.addExpertise(expertiseData);
      return expertise;
    } catch (error: any) {
      console.error("Error in expertise service:", error);
      throw new Error("Failed to retrieve expertise");
    }
  }
  async updateExpertise(id: string, expertiseData: IExpertise): Promise<IExpertise> {
    try {
      const expertise = await this.adminRepository.findExpertiseById(id);
      if (!expertise) {
        throw new Error("Expertise not found");
      }
      return await this.adminRepository.updateExpertise(id, expertiseData);
    } catch (error: any) {
      console.error("Error in expertise service:", error);
      throw new Error("Failed to update expertise");
    }
  }
  async blockExpertise(id: string): Promise<IExpertise | null> {
    try {
      const expertise = await this.adminRepository.findExpertiseById(id);
      if (!expertise) {
        throw new Error("expertise not found");
      }
      return this.adminRepository.blockExpertise(id);
    } catch (error: any) {
      console.error("Error in expertise service:", error);
      throw new Error("Failed to block expertise");
    }
  }

  async unBlockExpertise(id: string): Promise<IExpertise | null> {
    try {
      const expertise = await this.adminRepository.findExpertiseById(id);
      if (!expertise) {
        throw new Error("expertise not found");
      }
      return this.adminRepository.unBlockExpertise(id);
    } catch (error: any) {
      console.error("Error in expertise service:", error);
      throw new Error("Failed to unblock expertise");
    }
  }

  async addEmployeeId(employeeData: EmployeeId): Promise<EmployeeId> {
    try {
      const existingEmail = await this.adminRepository.findEmployeeByEmail(employeeData.email);
      if (existingEmail) {
        throw new Error("Employee with this email already exists");
      }
      const employee = await this.adminRepository.addEmployeeId(employeeData);
      return employee;
    } catch (error: any) {
      console.error("Error in expertise service:", error);
      throw new Error("Failed to retrieve expertise");
    }
  }
}
export default AdminService;
