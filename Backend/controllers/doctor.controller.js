import Doctor from "../models/doctor.model.js"; // Your Doctor model
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cloudinary from "../utils/cloudinary.js";
import User from "../models/user.model.js";

export const registerDoctor = async (req, res) => {
    try {
        console.log("RegisterDoctor request body:", req.body);
        console.log("RegisterDoctor file info:", req.file);

        const { name, email, password, phone, registrationId, specialization } = req.body;

        if (!req.file) {
            return res.status(400).json({ message: "Certificate file is required." });
        }

        // Upload certificate to Cloudinary
        const result = await cloudinary.uploader.upload(req.file.path, {
            folder: "doctor_certificates",
            resource_type: "auto",
        });

        const certificateUrl = result.secure_url;

        // Validate license format
        const licenseRegex = /^MMC\/\d{6}$/;
        if (!licenseRegex.test(registrationId)) {
            return res.status(400).json({ message: "Invalid registration ID format. Use MMC/123456." });
        }

        // Check if the doctor already exists
        const existingDoctor = await Doctor.findOne({ email });
        if (existingDoctor) {
            return res.status(400).json({ message: "Doctor already exists!" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new doctor
        const newDoctor = new Doctor({
            name,
            email,
            password: hashedPassword,
            phone,
            registrationId,
            certificate: certificateUrl, // Store Cloudinary URL
            specialization,
            verified: false, // Initially not verified
        });

        await newDoctor.save();

        res.status(201).json({ message: "Doctor registered successfully", doctorId: newDoctor._id });
    } catch (err) {
        console.error("Error registering doctor:", err);
        res.status(500).json({ message: "Error registering doctor", error: err.message });
    }
};

export const updateDoctorProfile = async (req, res) => {
    try {
        const doctorId = req.doctor.id;
        console.log("UpdateDoctorProfile req.body:", req.body);
        const { name, phone, specialization, type, education, highestQualification, yearsOfExperience, medicalLicenseNumber, gender, dateOfBirth } = req.body;

        // Sanitize empty strings to undefined to avoid overwriting with empty
        const sanitize = (value) => (value === "" ? undefined : value);

        const updateData = {
            name: sanitize(name),
            phone: sanitize(phone),
            specialization: sanitize(specialization),
            type: sanitize(type),
            education: sanitize(education),
            highestQualification: sanitize(highestQualification),
            yearsOfExperience: sanitize(yearsOfExperience),
            medicalLicenseNumber: sanitize(medicalLicenseNumber),
            gender: sanitize(gender),
            dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
        };

        if (req.file) {
            // Upload new certificate to Cloudinary
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: "doctor_certificates",
                resource_type: "auto",
            });
            updateData.certificate = result.secure_url;
            updateData.verified = false; // Reset verification on new certificate upload
        }

        console.log("UpdateDoctorProfile updateData:", updateData);

        const updatedDoctor = await Doctor.findByIdAndUpdate(doctorId, updateData, { new: true }).select("-password -__v");

        if (!updatedDoctor) {
            return res.status(404).json({ message: "Doctor not found" });
        }

        res.status(200).json({ message: "Profile updated successfully", doctor: updatedDoctor });
    } catch (error) {
        console.error("Error updating doctor profile:", error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export const loginDoctor = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log(email, password);
        const doctor = await Doctor.findOne({ email });
        if (!doctor) {
            return res.status(404).json({ message: "Doctor not found" });
        }

        const isPasswordValid = await bcrypt.compare(password, doctor.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = jwt.sign({ id: doctor._id }, process.env.JWT_SECRET, {
            expiresIn: "24h"
        });

        res.status(200).json({
            message: "Login successful",
            token,
            doctor: {
                id: doctor._id,
                name: doctor.name,
                email: doctor.email,
            }
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Error during login", error: error.message });
    }
};

export const getDoctorProfile = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.doctor.id).select("-password -__v");
        if (!doctor) {
            return res.status(404).json({ message: "Doctor not found" });
        }
        res.status(200).json(doctor);
    } catch (error) {
        console.error("Error fetching doctor profile:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

export const verifyVaccination = async (req, res) => {
    try {
        const doctorId = req.doctor.id;
        const { userId, vaccineName } = req.body;

        if (!userId || !vaccineName) {
            return res.status(400).json({ message: "User ID and vaccine name are required" });
        }

        // Find the user
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Find the vaccination record
        const vaccination = user.vaccinations.find(v => v.vaccine === vaccineName);
        if (!vaccination) {
            return res.status(404).json({ message: "Vaccination record not found" });
        }

        // Check if vaccination is completed
        if (!vaccination.isCompleted) {
            return res.status(400).json({ message: "Vaccination is not marked as completed yet" });
        }

        // Mark as verified
        vaccination.isVerified = true;

        await user.save();

        res.status(200).json({ message: "Vaccination verified successfully" });
    } catch (error) {
        console.error("Error verifying vaccination:", error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};
