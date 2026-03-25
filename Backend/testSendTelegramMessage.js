import { sendTelegramMessage } from "./utils/telegram.js";

const testChatId = "5169876973"; // User's telegramChatId
const testMessage = "This is a test message from the vaccination reminder system.";

const sendTestMessage = async () => {
  try {
    await sendTelegramMessage(testChatId, testMessage);
    console.log("Test message sent successfully.");
  } catch (error) {
    console.error("Failed to send test message:", error.message);
  }
};

sendTestMessage();
