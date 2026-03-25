import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        phone: { type: String, required: true },
        registrationId: { type: String, required: true, match: /^MMC\/\d{6}$/ },
        certificate: { type: String, required: true }, // URL to uploaded file in Cloudinary
        specialization: { type: String, required: false }, // Renamed from type to specialization
        education: { type: String, required: false },
        highestQualification: { type: String, required: false },
        yearsOfExperience: { type: Number, required: false },
        medicalLicenseNumber: { type: String, required: false },
        gender: { type: String, required: false },
        dateOfBirth: { type: Date, required: false },
        verified: { type: Boolean, default: false }, // To mark if doctor is verified after certificate approval
    },
    { timestamps: true }
);

const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;
