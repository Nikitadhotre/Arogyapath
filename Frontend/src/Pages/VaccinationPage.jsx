import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const VaccinationPage = () => {
  const [vaccinations, setVaccinations] = useState(() => {
    const stored = localStorage.getItem("vaccine");
    return stored ? JSON.parse(stored) : [];
  });

  const [newVaccine, setNewVaccine] = useState("");
  const [newDate, setNewDate] = useState("");
  const [reminders, setReminders] = useState(() => {
    const storedReminders = localStorage.getItem("reminders");
    return storedReminders ? JSON.parse(storedReminders) : [];
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const reduxUser = useSelector((state) => state.auth?.user);
  const [user, setUser] = useState(reduxUser || null);

  useEffect(() => {
    if (!reduxUser) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
  }, [reduxUser]);

  useEffect(() => {
    localStorage.setItem("vaccine", JSON.stringify(vaccinations));
  }, [vaccinations]);

  // Mark vaccine as completed and persist in localStorage
  const handleMarkAsCompleted = (index) => {
    const updatedReminders = [...reminders];
    updatedReminders[index].status = "Completed";
    updatedReminders[index].completedDate = new Date().toLocaleDateString();

    // Update state and localStorage to persist completed status
    setReminders(updatedReminders);
    localStorage.setItem("reminders", JSON.stringify(updatedReminders));
  };

  useEffect(() => {
    const fetchReminders = async () => {
      if (!user) return;

      setLoading(true);
      try {
        const response = await axios.post("http://localhost:8000/api/v1/users/reminders", {
          userId: user._id,
        });

        const formatted = Array.isArray(response.data.reminders)
          ? response.data.reminders.map((r) => ({
              ...r,
              status: r.status || "Pending",
              completedDate: r.completedDate || null,
            }))
          : [];

        // Update state and store the data in localStorage
        setReminders(formatted);
        localStorage.setItem("reminders", JSON.stringify(formatted));
      } catch (error) {
        console.error("Error fetching reminders:", error);
        setError("Failed to load reminders.");
      } finally {
        setLoading(false);
      }
    };

    fetchReminders();
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-teal-700 mb-6 text-center">
          Vaccination Records
        </h2>

        {/* Upcoming Vaccine Reminders */}
        <div className="w-full p-4 mt-10">
          <h3 className="text-xl font-semibold mb-4">Upcoming Vaccine Reminders</h3>
          {loading ? (
            <p className="text-center text-gray-500">Loading reminders...</p>
          ) : error ? (
            <p className="text-center text-red-500">{error}</p>
          ) : (
            <div className="space-y-4">
              {Array.isArray(reminders) && reminders.length > 0 ? (
                reminders.slice(0, 5).map((reminder, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center bg-white border border-teal-100 shadow-md rounded-xl p-4 transition hover:shadow-lg"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-teal-800 mb-1">
                        {reminder.vaccineName}
                      </h3>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Due Date:</span>{" "}
                        {new Date(reminder.dueDate).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Remaining Days:</span>{" "}
                        {reminder.remainingDays} days
                      </p>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Status:</span>{" "}
                        <span
                          className={`${
                            reminder.status === "Completed"
                              ? "text-green-600"
                              : "text-yellow-600"
                          }`}
                        >
                          {reminder.status}
                        </span>
                      </p>
                      {reminder.status === "Completed" && reminder.completedDate && (
                        <p className="text-sm text-gray-700">
                          <span className="font-medium">Completed Date:</span>{" "}
                          {reminder.completedDate}
                        </p>
                      )}
                    </div>

                    {reminder.status !== "Completed" && (
                      <div className="flex items-center">
                        <button
                          className="bg-teal-600 text-white py-2 px-4 rounded-md hover:bg-teal-700 text-sm"
                          onClick={() => handleMarkAsCompleted(index)}
                        >
                          Mark as Completed
                        </button>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500">No upcoming reminders.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VaccinationPage;
