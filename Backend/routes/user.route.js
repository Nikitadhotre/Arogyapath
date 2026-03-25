import express from 'express';
import { login, logout, register, updateUserProfile } from "../controllers/user.controller.js";
import isAuthenticated from '../middlewares/authMiddleware.js';
import { getVaccinationScheduleByUserRole } from '../controllers/vaccineReminderController.js';
import getReminder from '../services/getRemainders.js';
import upload from '../middlewares/upload.middleware.js';

const router = express.Router();

// User Routes
router.route("/signup").post(register);
router.route("/login").post(login);
router.route("/reminders").post(getReminder);
router.route("/logout").get(logout);
router.route("/vaccine-schedule").get(isAuthenticated, getVaccinationScheduleByUserRole);

import { getUserProfile } from "../controllers/user.controller.js";

// New route to update user profile
router.route("/profile").put(isAuthenticated, upload.single("profilePicture"), updateUserProfile);

// New route to get user profile
router.route("/profile").get(isAuthenticated, getUserProfile);

export default router;
