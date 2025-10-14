import { Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { IAdminController } from "./interface/IAdminController";
import AdminService from "../services/AdminService";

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

@injectable()
class adminController implements IAdminController {
  constructor(@inject("AdminService") private adminService: AdminService) {}

  addCounsellor = async (req: Request, res: Response): Promise<void> => {
    try {
      console.log("daaaa   ❤️❤️❤️❤️❤️❤️");

      const currentId = req.user?.id;
      if (!currentId) {
        res.status(401).json({ success: false, message: "Unauthorized" });
        return;
      }

      const counsellorData: ICounsellorData = req.body;

      // Validate required fields
      if (
        !counsellorData.name ||
        // !counsellorData.email ||
        !counsellorData.location ||
        !counsellorData.qualification ||
        !counsellorData.experience
      ) {
        res.status(400).json({ success: false, message: "Missing required fields" });
        return;
      }

      const counsellor = await this.adminService.addCounsellor(currentId, counsellorData);

      res.status(201).json({
        success: true,
        data: counsellor,
        message: "Counsellor added successfully",
      });
    } catch (error: any) {
      console.error("Error in addCounsellor controller:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to add counsellor",
      });
    }
  };

  getCounsellors = async (_req: Request, res: Response): Promise<void> => {
    try {
      const counsellors = await this.adminService.getCounsellors();
      res.status(200).json(counsellors);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  blockCounsellors = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.params;
      console.log(userId, "userid");
      if (!userId) {
        res.status(400).json({ message: "User ID is required" });
        return;
      }
      const updatedCounsellor = await this.adminService.blockCounsellors(userId);
      res.status(200).json({
        success: true,
        data: updatedCounsellor,
        message: "Counsellor blocked successfully",
      });
    } catch (error: any) {
      console.error("Controller Error - blockUser:", error);
      res.status(500).json({ success: false, message: error.message || "Internal Server Error" });
    }
  };

  unBlockCounsellors = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.params;
      console.log(userId, "oooo");
      if (!userId) {
        res.status(400).json({ message: "User ID is required" });
        return;
      }
      const updatedCounsellor = await this.adminService.unBlockCounsellors(userId);
      res.status(200).json({
        success: true,
        data: updatedCounsellor,
        message: "Counsellor unblocked successfully",
      });
    } catch (error: any) {
      console.error("Controller Error - unblockUser:", error);
      res.status(500).json({ success: false, message: error.message || "Internal Server Error" });
    }
  };

  updateCounsellor = async (req: Request, res: Response): Promise<void> => {
    try {
      const currentId = req.user?.id;
      if (!currentId) {
        res.status(401).json({ success: false, message: "Unauthorized" });
        return;
      }

      const { id } = req.params;
      const counsellorData: ICounsellorData & {
        rating?: number;
        sessions?: number;
        isBlocked?: boolean;
      } = req.body;

      // Validate required fields
      if (
        !counsellorData.name ||
        // !counsellorData.email ||
        !counsellorData.location ||
        !counsellorData.qualification ||
        !counsellorData.experience
      ) {
        res.status(400).json({ success: false, message: "Missing required fields" });
        return;
      }

      const updatedCounsellor = await this.adminService.updateCounsellor(
        id as string,
        counsellorData
      );

      res.status(200).json({
        success: true,
        data: updatedCounsellor,
        message: "Counsellor updated successfully",
      });
    } catch (error: any) {
      console.error("Error in updateCounsellor controller:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to update counsellor",
      });
    }
  };

  addCollegeData = async (req: Request, res: Response): Promise<void> => {
    try {
      const collegeData = req.body;

      // Validate required fields
      if (!collegeData.collegeName || !collegeData.mobile || !collegeData.email) {
        res.status(400).json({
          success: false,
          message: "Missing required fields: collegeName, mobile, email",
        });
        return;
      }

      const addedCollege = await this.adminService.addCollegeData(collegeData);

      res.status(201).json({
        success: true,
        data: addedCollege,
        message: "College added successfully",
      });
    } catch (error: any) {
      console.error("Error in addCollegeData:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to add college",
      });
    }
  };

  UpdateCollegeData = async (req: Request, res: Response): Promise<void> => {
    try {
      const { editingId } = req.params;

      if (!editingId) {
        res.status(400).json({
          success: false,
          message: "College ID is required",
        });
        return;
      }

      const updateData = req.body; // Direct access to body, not nested

      const updatedCollege = await this.adminService.UpdateCollegeData(editingId, updateData);

      res.status(200).json({
        success: true,
        data: updatedCollege,
        message: "College updated successfully",
      });
    } catch (error: any) {
      console.error("Error in UpdateCollegeData controller:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to update college",
      });
    }
  };

  getAllColleges = async (_req: Request, res: Response): Promise<void> => {
    try {
      const colleges = await this.adminService.getAllColleges();

      res.status(200).json({
        success: true,
        data: colleges,
        message: "Colleges retrieved successfully",
      });
    } catch (error: any) {
      console.error("Error in getAllColleges:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  };

  getCollegesList = async (_req: Request, res: Response): Promise<void> => {
    try {
      const colleges = await this.adminService.getCollegesList();

      res.status(200).json({
        success: true,
        data: colleges,
        message: "Colleges retrieved successfully",
      });
    } catch (error: any) {
      console.error("Error in getAllColleges:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  };

  createUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const userData = req.body;

      const user = await this.adminService.createUser(userData);

      res.status(200).json({
        success: true,
        data: user,
        message: "user created successfully",
      });
    } catch (error: any) {
      console.error("Error in getAllColleges:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  };

  updateAdminUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = req.params;

      if (!userId) {
        res.status(400).json({
          success: false,
          message: "user ID is required",
        });
        return;
      }

      const updateData = req.body; // Direct access to body, not nested

      const updatedUser = await this.adminService.updateAdminUser(userId, updateData);

      res.status(200).json({
        success: true,
        data: updatedUser,
        message: "user updated successfully",
      });
    } catch (error: any) {
      console.error("Error in UpdateCollegeData controller:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to update college",
      });
    }
  };

  getUsersList = async (_req: Request, res: Response): Promise<void> => {
    try {
      const users = await this.adminService.getUsersList();

      res.status(200).json({
        success: true,
        data: users,
        message: "user list retrieved successfully",
      });
    } catch (error: any) {
      console.error("Error in getAllColleges:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  };

  getExpertise = async (_req: Request, res: Response): Promise<void> => {
    try {
      const expertises = await this.adminService.getExpertise();

      res.status(200).json({
        success: true,
        data: expertises,
        message: "expertise list retrieved successfully",
      });
    } catch (error: any) {
      console.error("Error in expertise:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  };
  addExpertise = async (req: Request, res: Response): Promise<void> => {
    try {
      const expertiseData = req.body;

      if (!expertiseData.name || !expertiseData.description) {
        res.status(400).json({
          success: false,
          message: "Name and description are required",
        });
        return;
      }

      const addedExpertise = await this.adminService.addExpertise(expertiseData);

      res.status(200).json({
        success: true,
        data: addedExpertise,
        message: "Expertise added successfully",
      });
    } catch (error: any) {
      console.error("Error in addExpertise controller:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to add expertise",
      });
    }
  };
  updateExpertise = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      console.log(id, "id in update expertise");

      const expertiseData = req.body;

      if (!id) {
        res.status(400).json({
          success: false,
          message: "Expertise ID is required",
        });
        return;
      }

      const updatedExpertise = await this.adminService.updateExpertise(id, expertiseData);

      res.status(200).json({
        success: true,
        data: updatedExpertise,
        message: "Expertise updated successfully",
      });
    } catch (error: any) {
      console.error("Error in updateExpertise controller:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to update expertise",
      });
    }
  };
  blockExpertise = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      if (!id) {
        res.status(400).json({
          success: false,
          message: "Expertise ID is required",
        });
        return;
      }

      const blockedExpertise = await this.adminService.blockExpertise(id);

      res.status(200).json({
        success: true,
        data: blockedExpertise,
        message: "Expertise blocked successfully",
      });
    } catch (error: any) {
      console.error("Error in blockExpertise controller:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to block expertise",
      });
    }
  };

  unBlockExpertise = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      if (!id) {
        res.status(400).json({
          success: false,
          message: "Expertise ID is required",
        });
        return;
      }

      const unblockedExpertise = await this.adminService.unBlockExpertise(id);

      res.status(200).json({
        success: true,
        data: unblockedExpertise,
        message: "Expertise unblocked successfully",
      });
    } catch (error: any) {
      console.error("Error in unBlockExpertise controller:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to unblock expertise",
      });
    }
  };
  addEmployeeId = async (req: Request, res: Response): Promise<void> => {
    try {
      const employeeData = req.body;
      if (
        !employeeData.name ||
        !employeeData.email ||
        !employeeData.phone ||
        !employeeData.company ||
        !employeeData.bloodGroup ||
        !employeeData.address
      ) {
        res.status(400).json({
          success: false,
          message: "Missing required fields: name, email, phone, company, bloodGroup, address",
        });
        return;
      }

      const addedEmployee = await this.adminService.addEmployeeId(employeeData);

      res.status(201).json({
        success: true,
        data: addedEmployee,
        message: "Employee added successfully",
      });
    } catch (error: any) {
      console.error("Error in addEmployeeId:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to add employee",
      });
    }
  };
}

export default adminController;
