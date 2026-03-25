import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaUserMd,
  FaStar,
} from "react-icons/fa";

const DoctorProfile = () => {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCertificate, setShowCertificate] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctorProfile = async () => {
      const token = localStorage.getItem("doctorToken");

      if (!token) {
        navigate("/doctor/login");
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:8000/api/v1/doctors/profile",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json();

        if (response.ok) {
          setDoctor(result);
        } else {
          alert("Session expired or invalid token. Please login again.");
          localStorage.removeItem("doctorToken");
          navigate("/doctor/login");
        }
      } catch (error) {
        alert("An error occurred while fetching profile.");
        navigate("/doctor/login");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctorProfile();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="text-gray-600 text-lg font-semibold">
          Loading profile...
        </div>
      </div>
    );
  }

  if (!doctor) {
    return null;
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <div className="flex flex-col md:flex-row md:space-x-10">
          {/* Profile Picture and Basic Info */}
          <div className="flex flex-col items-center md:items-start md:w-1/3 relative">
            <img
              src={doctor.profilePhoto || "/src/assets/doctor_profile.avif"}
              alt="Doctor Profile"
              className="rounded-full w-40 h-40 object-cover shadow-md"
            />
            <div
              className="absolute top-0 right-0 cursor-pointer"
              onClick={() => navigate("/doctor/profile/edit")}
              aria-label="Edit Profile"
              role="button"
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  navigate("/doctor/profile/edit");
                }
              }}
            >
              <img
                src="/src/assets/edit_icon.png"
                alt="Edit Profile Icon"
                className="h-8 w-8 m-2"
              />
            </div>
            <div className="mt-4 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-900">
                {doctor.name}
              </h1>
              <p className="text-gray-600 mt-1">{doctor.specialization || "General Practitioner"}</p>
              <span className="inline-block mt-2 px-3 py-1 text-sm font-semibold text-green-700 bg-green-100 rounded-full">
                Available
              </span>
            </div>
            <div className="mt-6 space-y-3 text-gray-700">

              <div className="flex items-center space-x-3">
                <FaUserMd className="text-blue-500" />
                <span><strong>Highest Qualification:</strong> {doctor.highestQualification || "N/A"}</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaUserMd className="text-blue-500" />
                <span><strong>Years of Experience:</strong> {doctor.yearsOfExperience || "N/A"}</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaUserMd className="text-blue-500" />
                <span><strong>Medical License Number:</strong> {doctor.medicalLicenseNumber || "N/A"}</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaUserMd className="text-blue-500" />
                <span><strong>Gender:</strong> {doctor.gender || "N/A"}</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaUserMd className="text-blue-500" />
                <span><strong>Date of Birth:</strong> {doctor.dateOfBirth ? new Date(doctor.dateOfBirth).toLocaleDateString() : "N/A"}</span>
              </div>
            </div>
            {/* Certificate View Button */}
            {doctor.certificate && (
              <div className="mt-6">
                <button
                  onClick={() => setShowCertificate(!showCertificate)}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  {showCertificate ? "Hide Certificate" : "View Certificate"}
                </button>
                {showCertificate && (
                  <div className="mt-4 p-4 bg-gray-50 rounded shadow">
                    {doctor.certificate.endsWith(".pdf") ? (
                      <embed
                        src={doctor.certificate}
                        type="application/pdf"
                        width="100%"
                        height="400px"
                        className="rounded"
                      />
                    ) : (
                      <img
                        src={doctor.certificate}
                        alt="Doctor Certificate"
                        className="max-w-xs border rounded"
                      />
                    )}
                  </div>
                )}
              </div>
            )}
            
          </div>

          {/* Stats and Contact Info */}
          <div className="mt-10 md:mt-0 md:w-2/3">
            {/* Contact Info */}
            <div className="bg-gray-50 p-6 rounded-lg shadow mb-8">
              <h3 className="text-xl font-semibold mb-4">
                Contact Information
              </h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-center space-x-3">
                  <FaEnvelope className="text-blue-500" />
                  <span>{doctor.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FaPhoneAlt className="text-green-500" />
                  <span>{doctor.phone}</span>
                </div>
              </div>
            </div>

            {/* Today's Patients */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Today's Patients</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-lg shadow border border-gray-200">
                  <p className="text-gray-800 font-semibold">09:40 AM</p>
                  <p className="text-gray-600">Routine check up</p>
                  <p className="text-gray-500 text-sm">Leslie Alexander</p>
                  <span className="inline-block mt-2 px-2 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                    Confirm
                  </span>
                </div>
                <div className="p-4 bg-white rounded-lg shadow border border-gray-200">
                  <p className="text-gray-800 font-semibold">09:40 AM</p>
                  <p className="text-gray-600">Dermatology consultation</p>
                  <p className="text-gray-500 text-sm">Savannah Nguyen</p>
                  <span className="inline-block mt-2 px-2 py-1 text-xs font-semibold text-yellow-700 bg-yellow-100 rounded-full">
                    Pending
                  </span>
                </div>
                <div className="p-4 bg-white rounded-lg shadow border border-gray-200">
                  <p className="text-gray-800 font-semibold">09:40 AM</p>
                  <p className="text-gray-600">Routine check up</p>
                  <p className="text-gray-500 text-sm">Jerome Bell</p>
                  <span className="inline-block mt-2 px-2 py-1 text-xs font-semibold text-red-700 bg-red-100 rounded-full">
                    Cancelled
                  </span>
                </div>
                <div className="p-4 bg-white rounded-lg shadow border border-gray-200">
                  <p className="text-gray-800 font-semibold">09:40 AM</p>
                  <p className="text-gray-600">Nutrition counseling</p>
                  <p className="text-gray-500 text-sm">Albert Flores</p>
                  <span className="inline-block mt-2 px-2 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                    Confirm
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
