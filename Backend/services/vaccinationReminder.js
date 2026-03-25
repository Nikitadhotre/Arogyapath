import { sendTelegramMessage } from "../utils/telegram.js";
import User from "../models/user.model.js";

const formatDate = (date) => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

const sendReminderToAllUsers = async () => {
  try {
    const today = new Date();

    const users = await User.find({ telegramChatId: { $exists: true, $ne: null } });

    for (const user of users) {
      const { dob, vaccinations, telegramChatId, fullname } = user;
      if (!dob || !vaccinations || vaccinations.length === 0) continue;

      console.log(`Processing user: ${fullname}, chatId: ${telegramChatId}`);

      // Filter incomplete vaccinations and calculate due dates
      const upcomingVaccines = vaccinations
        .filter(vaccine => !vaccine.isCompleted)
        .map(vaccine => {
          const dueDate = new Date(dob);
          dueDate.setDate(dueDate.getDate() + vaccine.dueAfterDays);
          return { vaccine, dueDate };
        })
        .filter(({ dueDate }) => {
          const diffTime = dueDate.getTime() - today.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          return diffDays >= 0 && diffDays <= 3;
        });

      if (upcomingVaccines.length === 0) {
        console.log(`No upcoming vaccines within 3 days for user: ${fullname}`);
        continue;
      }

      // Find the vaccine with the nearest due date
      upcomingVaccines.sort((a, b) => a.dueDate - b.dueDate);
      const nextVaccine = upcomingVaccines[0];

      const formattedDueDate = formatDate(nextVaccine.dueDate);
const message = `👋✨ Hello ${fullname}!

This is a gentle reminder from Arogyapath that your 💉 ${nextVaccine.vaccine.vaccine} vaccine is scheduled for 📆 ${formattedDueDate}.

🛡️ Let's keep you protected and healthy! 
✅ Please don’t miss your dose — your health is precious!

With care,  
Arogyapath Team 💚 `;




      try {
        await sendTelegramMessage(telegramChatId, message);
        console.log(`Telegram reminder sent to ${fullname} for vaccine ${nextVaccine.vaccine.vaccine}`);
      } catch (err) {
        console.error(`Failed to send Telegram reminder to ${fullname}:`, err.message);
      }
    }

    console.log("✅ Vaccine reminders sent to users with upcoming vaccines.");
  } catch (error) {
    console.error("❌ Error sending vaccine reminders:", error.message);
  }
};

export default sendReminderToAllUsers;
