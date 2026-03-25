import sendReminderToAllUsers from "../services/vaccinationReminder.js";

const testReminder = async () => {
  console.log("Starting test of vaccination reminder...");
  await sendReminderToAllUsers();
  console.log("Test completed.");
};

testReminder();
