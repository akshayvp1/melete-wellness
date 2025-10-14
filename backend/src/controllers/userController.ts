import { Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { IUserController } from "./interface/IUserController";
import UserService from "../services/UserService";

@injectable()
class UserController implements IUserController {
  constructor(@inject("UserService") private userService: UserService) {}

  frontGetCounsellors = async (_req: Request, res: Response): Promise<void> => {
    console.log("oooooo");
    try {
      const counsellors = await this.userService.frontGetCounsellors();
      res.status(200).json(counsellors);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  getEmployeeById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      if (!id) {
        res.status(400).json({ success: false, message: "Employee ID is required" });
        return;
      }
      const employee = await this.userService.getEmployeeById(id);
      if (!employee) {
        res.status(404).json({ success: false, message: "Employee not found" });
        return;
      }
      res.status(200).json({
        success: true,
        data: employee,
        message: "Employee retrieved successfully",
      });
    } catch (error: any) {
      console.error("Error in getEmployeeById controller:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  };
}
export default UserController;
