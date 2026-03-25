// backend/config.js
import dotenv from 'dotenv';
dotenv.config(); // This line is essential — it loads variables from .env

const config = {
    TWILIO_SID: process.env.TWILIO_ACCOUNT_SID,
    TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN,
    TWILIO_PHONE_NUMBER: process.env.TWILIO_PHONE_NUMBER,
    DB_URI: process.env.MONGO_URI, // Correcting to match the .env variable
    EMAIL_USER: process.env.EMAIL_USER,
    EMAIL_PASS: process.env.EMAIL_PASS,
};

export default config;