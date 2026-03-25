import jwt from "jsonwebtoken";

const verifyDoctorToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        console.error("No token provided in authorization header");
        return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("Decoded token payload:", decoded);
        req.doctor = decoded; // Assuming token contains `{ id: doctorId }`
        next();
    } catch (err) {
        console.error("Token verification error:", err);
        return res.status(403).json({ message: "Invalid or expired token" });
    }
};

export default verifyDoctorToken;
