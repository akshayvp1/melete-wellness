// import express from 'express';
// import { container } from 'tsyringe';
// import AdminAuthController from '../controllers/adminAuthController';
// import { adminAuthenticate, checkUserStatus } from '../middlewares/adminAuth'; // Adjust path as needed

// const admin = express.Router();

// const adminAuthController = container.resolve(AdminAuthController);

// admin.get('/check-status', adminAuthenticate, checkUserStatus, adminAuthController.checkStatus); // Added controller method
// admin.post('/verify-login', adminAuthController.signIn);
// admin.post('/add-counsellor', adminAuthenticate, adminAuthController.addCounsellor);
// admin.get('/get-counsellors', adminAuthenticate, adminAuthController.getCounsellors);
// admin.patch('/block-counsellor/:userId', adminAuthenticate, adminAuthController.blockCounsellors);
// admin.patch('/unblock-counsellor/:userId', adminAuthenticate, adminAuthController.unBlockCounsellors);
// admin.put('/update-counsellor/:id', adminAuthenticate, adminAuthController.updateCounsellor);
// admin.post('/refresh-token', adminAuthController.refreshToken);

// export default admin;

import express from "express";
import { container } from "tsyringe";
import AdminAuthController from "../controllers/adminAuthController";
import { adminAuthenticate, checkUserStatus } from "../middlewares/adminAuth";
import AdminController from "../controllers/adminController";
const admin = express.Router();

const adminAuthController = container.resolve(AdminAuthController);
const adminController = container.resolve(AdminController);

admin.get("/check-status", adminAuthenticate, checkUserStatus, adminAuthController.checkStatus);
admin.post("/verify-login", adminAuthController.signIn);
admin.post("/add-counsellor", adminAuthenticate, adminController.addCounsellor);
admin.get("/get-counsellors", adminAuthenticate, adminController.getCounsellors);
admin.patch("/block-counsellor/:userId", adminAuthenticate, adminController.blockCounsellors);
admin.patch("/unblock-counsellor/:userId", adminAuthenticate, adminController.unBlockCounsellors);
admin.put("/update-counsellor/:id", adminAuthenticate, adminController.updateCounsellor);
admin.post("/refresh-token", adminAuthController.refreshToken);
admin.post("/admin-logout", adminAuthenticate, adminAuthController.adminLogout);
admin.post("/add-college", adminController.addCollegeData);
admin.patch("/update-college/:editingId", adminController.UpdateCollegeData);

admin.get("/get-college", adminController.getAllColleges);

admin.get("/college-list", adminController.getCollegesList);
admin.post("/create-user", adminController.createUser);
admin.patch("/update-user/:userId", adminController.updateAdminUser);
admin.get("/users-list", adminController.getUsersList);
admin.get("/get-expertise", adminController.getExpertise);
admin.post("/add-expertise", adminController.addExpertise);
admin.patch("/update-expertise/:id", adminController.updateExpertise);
admin.patch("/block-expertise/:id", adminController.blockExpertise);
admin.patch("/unblock-expertise/:id", adminController.unBlockExpertise);
admin.post("/addEmployeeId", adminAuthenticate, adminController.addEmployeeId);

export default admin;
