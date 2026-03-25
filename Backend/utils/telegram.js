import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.TELEGRAM_BOT_TOKEN) {
    console.error("Error: TELEGRAM_BOT_TOKEN is not set in environment variables.");
}

export const sendTelegramMessage = async (chatId, message) => {
    try {
        if (!process.env.TELEGRAM_BOT_TOKEN) {
            throw new Error("TELEGRAM_BOT_TOKEN is not set");
        }
        await axios.post(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
            chat_id: chatId,
            text: message,
        });
    } catch (err) {
        console.error("Telegram send error:", err.response?.data || err.message);
    }
};
