import "reflect-metadata";
import { container } from "tsyringe";

// Models
import { User } from "../models/userModel";
import AdminModel from "../models/adminModels";
import CounsellorModel from "../models/counsellorModel";
import { AdminUser } from "../models/adminUser";
import { College } from "../models/collegeModel";
import Expertise from "../models/Expertise";
import { ContactModel } from "../models/contactModels";
import { Employee } from "../models/empoyeeIdModel";

// Repositories
import AdminAuthRepository from "../repositories/AdminAuthRepository";
import UserAuthRepository from "../repositories/UserAuthRepository";
import UserRepository from "../repositories/UserRepository";
import AdminRepository from "../repositories/AdminRepository";

// Services
import AdminAuthService from "../services/AdminAuthService";
import UserAuthService from "../services/UserAuthService";
import UserService from "../services/UserService";
import AdminService from "../services/AdminService";

// Controllers
import AdminAuthController from "../controllers/adminAuthController";
import AdminController from "../controllers/adminController";
import UserAuthController from "../controllers/userAuthController";
import UserController from "../controllers/userController";

// ===== Register Models =====
container.register("ContactModel", { useValue: ContactModel });
container.register("UserModel", { useValue: User });
container.register("CounsellorModel", { useValue: CounsellorModel });
container.register("AdminModel", { useValue: AdminModel });
container.register("CollegeModel", { useValue: College });
container.register("ExpertiseModel", { useValue: Expertise });
container.register("EmployeeModel", { useValue: Employee });
container.register("AdminUserModel", { useValue: AdminUser });

// ===== Register Repositories =====
container.register("AdminAuthRepository", { useClass: AdminAuthRepository });
container.register("UserAuthRepository", { useClass: UserAuthRepository });
container.register("UserRepository", { useClass: UserRepository });
container.register("AdminRepository", { useClass: AdminRepository });

// ===== Register Services =====
container.register("AdminService", { useClass: AdminService });
container.register("AdminAuthService", { useClass: AdminAuthService });
container.register("UserAuthService", { useClass: UserAuthService });
container.register("UserService", { useClass: UserService });

// ===== Register Controllers =====
container.register("AdminAuthController", { useClass: AdminAuthController });
container.register("AdminController", { useClass: AdminController });
container.register("UserAuthController", { useClass: UserAuthController });
container.register("UserController", { useClass: UserController });

export default container;
