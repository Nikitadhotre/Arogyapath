// src/Pages/AdminDashboard.jsx
import React from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
      <p className="mt-4">
        Manage users, doctors, and monitor the vaccination system.
      </p>

      {/* Example Admin Tools */}
      <div className="mt-8">
        <h2 className="text-2xl">User Management</h2>
        <ul>
          <li className="mt-2">
            <Link to="/manage-patients" className="text-blue-600">
              Manage Patients
            </Link>
          </li>
          <li className="mt-2">
            <Link to="/manage-doctors" className="text-blue-600">
              Manage Doctors
            </Link>
          </li>
        </ul>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl">System Stats</h2>
        <p>Total Users: 1000</p>
        <p>Total Vaccinations: 5000</p>
      </div>

      <div className="mt-8">
        <Link
          to="/admin-profile"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Update Profile
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
