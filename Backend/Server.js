import express from "express";
// import path from "path"; // Removed duplicate import
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";

// ✅ FIXED: Correct named import
import { vaccinationReminderCron } from "./cron/vaccinationReminderCron.js";

// Load environment variables
import path from "path";
dotenv.config({ path: path.resolve("./Backend/.env") });

// Create Express app
const app = express();

app.use('/uploads', express.static(path.join(process.cwd(), 'Backend/uploads')));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS configuration
app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
    })
);

// Import routes
import userRoute from "./routes/user.route.js";
import doctorRoute from "./routes/doctor.route.js";

// Use routes
app.use("/api/v1/users", userRoute);
app.use("/api/v1/doctors", doctorRoute);

// Multer error handling middleware
app.use((err, req, res, next) => {
    if (err.name === "MulterError" || err.message === "Only PDF, JPEG, or PNG files are allowed") {
        console.error("Multer error:", err.message);
        return res.status(400).json({ message: err.message });
    }
    next(err);
});

// Global error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Something went wrong!", error: err.message });
});

// Test route to check if server is working
app.get("/test", (req, res) => {
    res.json({ message: "Backend is working!" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    connectDB();

    // ✅ Start the vaccination reminder cron job
    vaccinationReminderCron();
});


import reminderRoutes from "./routes/reminder.js";
app.use("/api", reminderRoutes);
