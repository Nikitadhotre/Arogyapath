import express from "express";
import { loginDoctor, registerDoctor, getDoctorProfile, updateDoctorProfile, verifyVaccination } from "../controllers/doctor.controller.js";
import upload from "../middlewares/upload.middleware.js";
import verifyDoctorToken from "../middlewares/verifyDoctorToken.js"; // ⬅️ Add this if you want protected route

const router = express.Router();

router.post("/register", upload.single("certificate"), registerDoctor);
router.post("/login", loginDoctor);

// ⬇️ NEW route to fetch doctor profile
router.get("/profile", verifyDoctorToken, getDoctorProfile);

// New route to update doctor profile
router.put("/profile", verifyDoctorToken, upload.single("certificate"), updateDoctorProfile);

router.post("/verify-vaccination", verifyDoctorToken, verifyVaccination);

export default router;
