import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPhoneAlt, FaEnvelope, FaUser, FaIdCard } from "react-icons/fa";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [age, setAge] = useState("N/A");
  const [showCertificate, setShowCertificate] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem("token") || localStorage.getItem("userToken");
        if (!token) {
          navigate("/login");
          return;
        }
        const response = await fetch("http://localhost:8000/api/v1/users/profile", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          console.log("Fetched user profile data:", data);
          setUser(data);
          localStorage.setItem("user", JSON.stringify(data));
          setAge(calculateAge(data.dob));
        } else {
          // fallback to localStorage if API fails
          const storedUser = localStorage.getItem("user");
          if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            setAge(calculateAge(parsedUser.dob));
          }
        }
      } catch (error) {
        // fallback to localStorage on error
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
          setAge(calculateAge(parsedUser.dob));
        }
      }
    };

    fetchUserProfile();
  }, []);

  const formatDate = (dob) => {
    if (!dob) return "N/A";
    return new Date(dob).toLocaleDateString();
  };

  const calculateAge = (dob) => {
    if (!dob) return "N/A";
    const birthDate = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    if (years < 0) {
      return "N/A";
    }

    return `${years} years, ${months} months, ${days} days`;
  };

  const handleEdit = () => {
    navigate("/edit-profile");
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <p className="text-gray-600 text-lg font-semibold">
          Loading profile...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 ">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <div className="flex flex-col md:flex-row md:space-x-10">
          {/* Left Column: Profile Info */}
          <div className="flex flex-col items-center md:items-start md:w-1/3 relative">
            <img
              src={
                user.profilePic
                  ? `http://localhost:8000/${user.profilePic}`
                  : "/src/assets/dummy_profile_img.png"
              }
              alt="User Profile"
              className="rounded-full w-40 h-40 object-cover shadow-md"
            />
            <div
              className="absolute top-0 right-0 cursor-pointer"
              onClick={handleEdit}
              role="button"
              aria-label="Edit Profile"
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleEdit();
                }
              }}
            >
              <img
                src="/src/assets/edit_icon.png"
                alt="Edit Profile Icon"
                className="h-8 w-8 m-2"
              />
            </div>
            {/* Share QR Code Button */}
            {user.qrCodeDataUrl && (
              <div className="mt-6">
                <button
                  onClick={() => setShowQRCode(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  Share QR Code
                </button>
                {showQRCode && (
                  <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full">
                      <h3 className="text-lg font-semibold text-gray-700 mb-4">
                        Your Profile QR Code
                      </h3>
                      <img
                        src={user.qrCodeDataUrl}
                        alt="User Profile QR Code"
                        className="w-40 h-40 mx-auto mb-4"
                      />
                      <div className="flex justify-between">
                        <a
                          href={user.qrCodeDataUrl}
                          download={`Arogyapath_Profile_QR_${user.fullname}.png`}
                          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                        >
                          Download
                        </a>
                        <button
                          onClick={() => setShowQRCode(false)}
                          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="mt-4 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-900">
                {user.fullname}
              </h1>
              <p className="text-gray-600 mt-1">{user.userType || "User"}</p>
              <span className="inline-block mt-2 px-3 py-1 text-sm font-semibold text-green-700 bg-green-100 rounded-full">
                Active
              </span>
            </div>

            <div className="mt-6 space-y-3 text-gray-700">
              <div className="flex items-center space-x-3">
                <FaUser className="text-blue-500" />
                <span>
                  <strong>Date of Birth:</strong> {formatDate(user.dob)}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FaUser className="text-blue-500" />
                <span>
                  <strong>Age:</strong> {age}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhoneAlt className="text-green-500" />
                <span>
                  <strong>Phone:</strong> {user.phone || "N/A"}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FaUser className="text-blue-500" />
                <span>
                  <strong>Blood Group:</strong> {user.bloodGroup || "N/A"}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FaUser className="text-blue-500" />
                <span>
                  <strong>Gender:</strong> {user.gender || "N/A"}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FaUser className="text-blue-500" />
                <span>
                  <strong>Height (cm):</strong> {user.height || "N/A"}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FaUser className="text-blue-500" />
                <span>
                  <strong>Weight (kg):</strong> {user.weight || "N/A"}
                </span>
              </div>
              {user.licenseNumber && (
                <div className="flex items-center space-x-3">
                  <FaIdCard className="text-purple-500" />
                  <span>
                    <strong>License Number:</strong> {user.licenseNumber}
                  </span>
                </div>
              )}
            </div>

            {/* Certificate View Button */}
            <div className="mt-6">
              <button
                onClick={() => navigate("/vaccination-certificate")}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                View Certificate
              </button>
            </div>
          </div>

          {/* Right Column: Services Section */}
          <div className="mt-10 md:mt-0 md:w-2/3">
            <h3 className="text-2xl font-semibold text-teal-700 mb-6">
              Health Services
            </h3>

            <div className="flex flex-col gap-y-6">
              <Link to="/vaccination-records">
                <div className="bg-teal-100 text-teal-900 p-6 rounded-lg shadow hover:bg-teal-200 transition cursor-pointer">
                  <h4 className="font-semibold text-lg">Vaccination Records</h4>
                  <p className="text-sm text-gray-700">
                    View & verify your vaccination status.
                  </p>
                </div>
              </Link>

              <Link to="/government-schemes">
                <div className="bg-yellow-100 text-yellow-900 p-6 rounded-lg shadow hover:bg-yellow-200 transition cursor-pointer">
                  <h4 className="font-semibold text-lg">Govt. Schemes</h4>
                  <p className="text-sm text-gray-700">
                    Explore schemes you may benefit from.
                  </p>
                </div>
              </Link>

              <Link to="/reminders">
                <div className="bg-blue-100 text-blue-900 p-6 rounded-lg shadow hover:bg-blue-200 transition cursor-pointer">
                  <h4 className="font-semibold text-lg">Reminders</h4>
                  <p className="text-sm text-gray-700">
                    Upcoming doses & custom reminders.
                  </p>
                </div>
              </Link>

              <Link
                to="https://t.me/Arogyapath_reminder_bot"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="bg-blue-100 text-blue-900 p-6 rounded-lg shadow hover:bg-blue-200 transition cursor-pointer">
                  <h4 className="font-semibold text-lg">
                    📱 Connect with Telegram Bot
                  </h4>
                  <p className="text-sm text-gray-700">
                    Get health reminders directly on Telegram.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
