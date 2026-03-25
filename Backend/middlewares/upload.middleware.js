import multer from "multer";
import path from "path";

// Set up storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/certifications"); // You may create this folder manually
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    },
});

// File filter
const fileFilter = (req, file, cb) => {
    const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only PDF, JPEG, or PNG files are allowed"));
    }
};

const upload = multer({ storage, fileFilter });

export default upload;
