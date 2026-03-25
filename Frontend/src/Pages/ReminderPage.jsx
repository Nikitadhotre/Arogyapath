import React, { useState, useEffect } from "react";
import axios from "axios";

const ReminderPage = () => {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);


  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    const fetchReminders = async () => {
      const user = JSON.parse(storedUser)
      // console.log("Calleing Remnader,",user)
      try {
        const response = await axios.post("http://localhost:8000/api/v1/users/reminders", {
          userId: user?._id
        });
        console.log(response.data)
        setReminders(
          Array.isArray(response.data.reminders) ? response.data.reminders : []
        );
      } catch (error) {
        console.error("Error fetching reminders:", error);
        setReminders([]); // fallback in case of error
      } finally {
        setLoading(false);
      }
    };

    if (storedUser) {
      fetchReminders();
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-teal-700 mb-4">
          Upcoming Vaccination Reminders
        </h2>

        {loading ? (
          <p>Loading reminders...</p>
        ) : (
          <div className="space-y-4">
            {Array.isArray(reminders) && reminders.length > 0 ? (
              reminders.slice(0, 5).map((reminder, index) => (
                <div
                  key={index}
                  className="bg-white border border-teal-100 shadow-md rounded-xl p-4 transition hover:shadow-lg"
                >
                  <h3 className="text-lg font-semibold text-teal-800 mb-1">
                    {reminder.vaccineName}
                  </h3>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Due Date:</span>{" "}
                    {new Date(reminder.dueDate).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Remaining Days:</span> {reminder.remainingDays} days
                  </p>

                  {/* <button
                    className="mt-3 bg-teal-600 text-white py-2 px-4 rounded-md hover:bg-teal-700 text-sm"
                    onClick={() => alert(`Acknowledged: ${reminder.vaccineName}`)}
                  >
                    Acknowledge Reminder
                  </button> */}
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500">No upcoming reminders.</p>
            )}
          </div>


        )}
      </div>
    </div>
  );
};

export default ReminderPage;
