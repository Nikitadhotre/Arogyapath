// src/Pages/DoctorDashboard.jsx
import React from "react";
import { Link } from "react-router-dom";

const DoctorDashboard = () => {
  return (
    <div className="doctor-dashboard">
      <h1 className="text-3xl font-semibold">
        Welcome to the Doctor's Dashboard
      </h1>
      <p className="mt-4">
        Here you can manage patient records and review vaccination schedules.
      </p>

      {/* Example Data */}
      <div className="mt-8">
        <h2 className="text-2xl">Patient List</h2>
        <ul>
          <li className="mt-2">John Doe - Scheduled for Hepatitis B</li>
          <li className="mt-2">Jane Smith - Completed COVID-19 Vaccination</li>
          <li className="mt-2">Michael Johnson - Scheduled for Measles</li>
        </ul>
      </div>

      <div className="mt-8">
        <Link to="/patient-records" className="text-blue-600">
          View Patient Records
        </Link>
      </div>

      <div className="mt-8">
        <Link
          to="/doctor-profile"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Update Profile
        </Link>
      </div>
    </div>
  );
};

export default DoctorDashboard;
