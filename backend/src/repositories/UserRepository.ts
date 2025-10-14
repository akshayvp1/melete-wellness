import { inject, injectable } from "tsyringe";
import { IUserRepository } from "./interface/IUserRepository";
import { Model } from "mongoose";
import { ICounsellor } from "../interfaces/ICounsellor";
import { EmployeeId } from "../interfaces/IEmployeeId";

@injectable()
class UserRepository implements IUserRepository {
  private readonly counsellorModel: Model<ICounsellor>;
  private readonly employeeModel: Model<EmployeeId>;

  constructor(
    @inject("CounsellorModel") counsellorModel: Model<ICounsellor>,
    @inject("EmployeeModel") employeeModel: Model<EmployeeId>
  ) {
    this.counsellorModel = counsellorModel;
    this.employeeModel = employeeModel;
  }

  async frontGetCounsellors(): Promise<ICounsellor[]> {
    try {
      return await this.counsellorModel.find({}).sort({ experience: -1 }).exec();
    } catch (error) {
      console.error("Error fetching counsellors:", error);
      throw new Error("Failed to fetch counsellors");
    }
  }

  async getEmployeeById(employeeId: string): Promise<EmployeeId | null> {
    try {
      console.log("Searching for Employee ID:", employeeId);

      const employee = await this.employeeModel
        .findOne({ employeeId: { $regex: `^${employeeId}$`, $options: "i" } })
        .lean<EmployeeId>();

      if (!employee) {
        console.warn(`Employee with ID ${employeeId} not found`);
        return null;
      }

      return employee;
    } catch (error) {
      console.error("Error fetching employee by EmployeeId:", error);
      throw new Error(`Failed to fetch employee data`);
    }
  }
}

export default UserRepository;
