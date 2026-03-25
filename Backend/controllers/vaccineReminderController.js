import moment from "moment";
import  User  from '../models/user.model.js'; // Changed import here
import Vaccination from '../models/Vaccination.js';
import Twilio from "twilio";
import config from '../config.js';

const client = new Twilio(config.TWILIO_SID, config.TWILIO_AUTH_TOKEN);

// Function to calculate vaccine due date based on DOB
const calculateVaccineDueDate = (dob, vaccineDaysAfterBirth) => {
    const userAgeInDays = moment().diff(moment(dob), 'days');
    const dueDate = moment(dob).add(vaccineDaysAfterBirth, 'days');
    return {
        dueDate: dueDate,
        isDue: userAgeInDays >= vaccineDaysAfterBirth
    };
};

// Function to check if vaccines are due for a user
const checkVaccinesForUser = async (userId) => {
    try {
        const user = await User.findById(userId);
        if (!user) {
            console.log(`User not found with ID: ${userId}`);
            return [];
        }
        const vaccinationSchedule = await Vaccination.findOne({});
        if (!vaccinationSchedule || !vaccinationSchedule.childrenVaccinations) {
            console.log("Vaccination schedule not found or is empty.");
            return [];
        }
        const dueVaccines = [];

        vaccinationSchedule.childrenVaccinations.forEach(vaccine => {
            const vaccineDue = calculateVaccineDueDate(user.dob, vaccine.daysAfterBirth);
            if (vaccineDue.isDue) {
                dueVaccines.push({
                    vaccineName: vaccine.name,
                    dueDate: vaccineDue.dueDate.format('YYYY-MM-DD') // Format the date
                });
            }
        });

        return dueVaccines;
    } catch (error) {
        console.error("Error checking vaccines for user:", error);
        return [];
    }
};

// Function to send SMS reminder using Twilio
const sendSmsReminder = (phone, message) => {
    client.messages.create({
        body: message,
        from: config.TWILIO_PHONE_NUMBER,
        to: phone
    }).then(message => console.log(`SMS sent with SID: ${message.sid}`))
        .catch(error => console.error("Error sending SMS:", error));
};

// Function to send reminders for all users
const sendReminderToAllUsers = async () => {
    try {
        const users = await User.find({ userType: 'child' }); // Only send reminders to children
        for (const user of users) {
            const dueVaccines = await checkVaccinesForUser(user._id);
            dueVaccines.forEach(vaccine => {
                const message = `Reminder: Your child's vaccine '${vaccine.vaccineName}' is due on ${vaccine.dueDate}. Please visit your healthcare provider.`;
                sendSmsReminder(user.phone, message);
            });
        }
        console.log("Vaccine reminders sent to all child users.");
    } catch (error) {
        console.error("Error sending reminders to all users:", error);
    }
};

export { sendReminderToAllUsers };

// Controller to get upcoming vaccination reminders for a specific user
export const getVaccinationReminder = async (req, res) => {
    try {
        // Assuming you have middleware to authenticate and get user information
        // If the user ID is passed as a query parameter, use that.
        const userId = req.query.userId;

        if (!userId) {
            return res.status(400).json({ message: "User ID is required to fetch reminders." });
        }

        const dueVaccines = await checkVaccinesForUser(userId);

        res.status(200).json({ reminders: dueVaccines });
    } catch (error) {
        console.error("Error fetching vaccination reminders:", error);
        res.status(500).json({ message: "Failed to fetch reminders", error: error.message });
    }
};

// Optional: Controller to manually trigger sending reminders
export const triggerReminders = async (req, res) => {
    try {
        sendReminderToAllUsers();
        res.status(200).json({ message: "Reminder process initiated." });
    } catch (error) {
        console.error("Error triggering reminders:", error);
        res.status(500).json({ message: "Failed to trigger reminders.", error: error.message });
    }
};
 // your schedule model





// Controller to get the vaccination schedule based on user role





export const getVaccinationScheduleByUserRole = async (req, res) => {
    try {
        const user = req.user;
        console.log('🔐 Authenticated user:', user);

        if (!user) {
            return res.status(401).json({ message: "Unauthorized: User not found" });
        }

        // Try raw MongoDB fetch
        const rawDoc = await Vaccination.collection.findOne({});
        console.log("📄 Raw doc from MongoDB:", rawDoc);

        // Try using Mongoose model
        const scheduleDoc = await Vaccination.findOne({});
        console.log("📦 Mongoose parsed schedule:", scheduleDoc);

        if (!scheduleDoc) {
            return res.status(404).json({ message: "Vaccination schedule not found." });
        }

        const filteredSchedule = {
            childrenVaccinations: user.userType === "children" ? scheduleDoc.childrenVaccinations || [] : [],
            pregnantVaccinations: user.userType === "pregnant women" ? scheduleDoc.pregnantVaccinations || [] : []
        };

        console.log("✅ Final filtered schedule:", filteredSchedule);
        res.status(200).json({ schedule: filteredSchedule });

    } catch (error) {
        console.error("🔥 Error fetching vaccination schedule:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

