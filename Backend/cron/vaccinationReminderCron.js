// import cron from "node-cron";
// import sendReminderToAllUsers from "../services/vaccinationReminder.js";

// export const vaccinationReminderCron = () => {
//     // Schedule the cron job to run daily at 9 AM
//     cron.schedule("0 9 * * *", async () => {
//         console.log("⏰ Running Telegram vaccine reminder job...");
//         await sendReminderToAllUsers();
//     });
// };

import cron from "node-cron";
import sendReminderToAllUsers from "../services/vaccinationReminder.js";

export const vaccinationReminderCron = () => {
    // Schedule the cron job to run every minute for testing
    cron.schedule("* * * * *", async () => {
        console.log("⏰ Running Telegram vaccine reminder job...");
        await sendReminderToAllUsers();
    });
};
