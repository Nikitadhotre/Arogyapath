// telegramBot.js
import TelegramBot from "node-telegram-bot-api";
import dotenv from "dotenv";
import User from "./models/user.model.js"; // Adjust if needed

dotenv.config();

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, "👋 Welcome to Arogyapath!\nPlease enter your registered phone number to receive reminders here.");
});

bot.on("message", async (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text.trim();

    // Ignore if it's a command
    if (text.startsWith("/")) return;

        try {
            const user = await User.findOne({ phone: text });
            if (!user) {
                bot.sendMessage(chatId, "❌ Phone number not found. Please enter the number you used in Arogyapath.");
            } else {
                console.log(`Linking Telegram chatId ${chatId} to user with phone ${text}`);
                user.telegramChatId = chatId;
                await user.save();
                console.log(`Successfully saved telegramChatId for user with phone ${text}`);
                bot.sendMessage(chatId, "✅ Telegram successfully linked! You will now receive vaccination reminders here.");
            }
        } catch (err) {
            console.error("Error linking Telegram:", err);
            bot.sendMessage(chatId, "⚠️ Something went wrong. Please try again later.");
        }
});

export default bot;
