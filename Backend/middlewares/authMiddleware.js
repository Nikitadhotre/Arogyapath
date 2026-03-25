import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const isAuthenticated = async (req, res, next) => {
    try {
        let token = req.cookies.token;

        if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({
                message: "User not authenticated",
                success: false,
            });
        }

        const decode = jwt.verify(token, process.env.SECRET_KEY);

        if (!decode || !decode.userId || !decode.userRole) {
            return res.status(401).json({
                message: "Invalid token",
                success: false,
            });
        }

        req.user = {
            userId: decode.userId,
            userRole: decode.userRole,
        };

        console.log("Authenticated User:", req.user);
        next();
    } catch (error) {
        console.error("Authentication Error:", error.message);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};

export default isAuthenticated;
