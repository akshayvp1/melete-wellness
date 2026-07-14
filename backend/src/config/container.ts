import "reflect-metadata";
import { container } from "tsyringe";



// Repositories

import UserAuthRepository from "../repositories/UserAuthRepository";
import UserRepository from "../repositories/UserRepository";

import UserAuthService from "../services/UserAuthService";
import UserService from "../services/UserService";

import UserAuthController from "../controllers/userAuthController";
import UserController from "../controllers/userController";



// ===== Register Repositories =====
container.register("UserAuthRepository", { useClass: UserAuthRepository });
container.register("UserRepository", { useClass: UserRepository });

// ===== Register Services =====
container.register("UserAuthService", { useClass: UserAuthService });
container.register("UserService", { useClass: UserService });

// ===== Register Controllers =====
container.register("UserAuthController", { useClass: UserAuthController });
container.register("UserController", { useClass: UserController });

export default container;
