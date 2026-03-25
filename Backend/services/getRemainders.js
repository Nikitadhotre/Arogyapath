// controllers/vaccineReminderController.js
import moment from "moment";
import User from '../models/user.model.js';  // Ensure this also uses `export default`
import Vaccination from '../models/Vaccination.js';

console.log("Inisde User Remmainder")

// Function to calculate vaccine due date based on DOB
const calculateUpcomingVaccine = (dob, vaccineDaysAfterBirth) => {
    const today = moment();
    const dueDate = moment(dob).add(vaccineDaysAfterBirth, 'days');
    const remainingDays = dueDate.diff(today, 'days'); // difference from today to due date

    return {
        dueDate: dueDate,
        isDue: remainingDays <= 0,
        remainingDays: remainingDays > 0 ? remainingDays : 0 // If it's overdue, show 0
    };
};

// Function to check if vaccines are due for a user
const checkVaccinesForUser = async (userId) => {
    const user = await User.findById(userId);
    const vaccinationSchedule = await Vaccination.findOne({});
    const upcomingVaccine = [];
   

    vaccinationSchedule.childrenVaccinations.forEach(vaccine => {
      if(vaccine.targetGroup==user.userType){
        const vaccineDue = calculateUpcomingVaccine(user.dob, vaccine.daysAfterBirth);
        
        if (!vaccineDue.isDue) {
          upcomingVaccine.push({
            vaccineName: vaccine.name,
            dueDate: vaccineDue.dueDate,
            remainingDays: vaccineDue.remainingDays
          });
        }
      }
    });

    return upcomingVaccine;
};



// Controller to get upcoming vaccination reminders for the logged-in user
 const getReminder = async (req, res) => {
    try {

        // console.log("User",req.body.userId)
        const userId = req.body.userId;
        const Vaccines = await checkVaccinesForUser(userId);

        res.status(200).json({ reminders: Vaccines });
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch reminders", error });
    }
};

export default getReminder;