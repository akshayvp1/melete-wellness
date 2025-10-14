import { inject, injectable } from "tsyringe";
import { IUserService } from "./interface/IUserService";
import { ICounsellor } from "../interfaces/ICounsellor";
import UserRepository from "../repositories/UserRepository";
import { EmployeeData } from "./AdminAuthService";
@injectable()
class UserService implements IUserService {
  constructor(@inject("UserRepository") private userRepository: UserRepository) {}

  async frontGetCounsellors(): Promise<ICounsellor[]> {
    try {
      const counsellors = await this.userRepository.frontGetCounsellors();
      return counsellors || [];
    } catch (error: any) {
      console.error("Error in getCounsellors service:", error);
      throw new Error(error.message || "Failed to retrieve counsellors.");
    }
  }

  async getEmployeeById(id: string): Promise<EmployeeData> {
    try {
      const employee = await this.userRepository.getEmployeeById(id);
      if (!employee) {
        throw new Error("Employee not found");
      }
      return employee;
    } catch (error: any) {
      console.error("Error in getEmployeeById service:", error);
      throw new Error("Failed to retrieve employee data");
    }
  }
}
export default UserService;
