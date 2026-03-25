// src/Pages/PatientDashboard.jsx
import React from "react";
import { Link } from "react-router-dom";

const PatientDashboard = () => {
  return (
    <div className="patient-dashboard">
      <h1 className="text-3xl font-semibold">Welcome to Your Dashboard</h1>
      <p className="mt-4">
        Here you can view your vaccination history, upcoming vaccinations, and
        more.
      </p>

      {/* Example Data */}
      <div className="mt-8">
        <h2 className="text-2xl">Vaccination History</h2>
        <ul>
          <li className="mt-2">COVID-19 - Completed</li>
          <li className="mt-2">Hepatitis B - Completed</li>
          <li className="mt-2">Measles - Scheduled</li>
        </ul>
      </div>

      <div className="mt-8">
        <Link to="/vaccination-schedule" className="text-blue-600">
          View Vaccination Schedule
        </Link>
      </div>

      {/* Optionally add buttons for managing user data */}
      <div className="mt-8">
        <Link
          to="/update-profile"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Update Profile
        </Link>
      </div>
    </div>
  );
};

export default PatientDashboard;
