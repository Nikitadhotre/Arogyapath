import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const DoctorSignup = () => {
  const navigate = useNavigate();

  const [doctorData, setDoctorData] = useState({
    name: "",
    email: "",
    phone: "",
    registrationId: "",
    password: "",
    certificate: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "certificate") {
      setDoctorData((prev) => ({ ...prev, certificate: files[0] }));
    } else {
      setDoctorData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validateRegistrationId = (id) => {
    const licenseRegex = /^MMC\/\d{6}$/;
    return licenseRegex.test(id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateRegistrationId(doctorData.registrationId)) {
      alert("Invalid Registration ID format. Please use MMC/123456.");
      return;
    }

    const formData = new FormData();
    formData.append("name", doctorData.name);
    formData.append("email", doctorData.email);
    formData.append("phone", doctorData.phone);
    formData.append("registrationId", doctorData.registrationId);
    formData.append("password", doctorData.password);
    formData.append("certificate", doctorData.certificate);

    try {
      const response = await fetch("http://localhost:8000/api/v1/doctors/register", {
        method: "POST",
        body: formData,
      });

      let result;
      try {
        result = await response.json();
      } catch (jsonError) {
        const text = await response.text();
        console.error("Failed to parse JSON response:", jsonError, "Response text:", text);
        alert("Registration failed: Invalid server response");
        return;
      }

      if (response.ok) {
        if (result.token) {
          localStorage.setItem("doctorToken", result.token);
        } else {
          console.warn("No token received from backend");
        }

        alert("Doctor registered successfully");
        navigate("/doctor/login");
      } else {
        console.error("Backend error response:", result);
        alert(result.message || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("An error occurred during registration");
    }
  };

  return (
    <div className="flex justify-center items-center bg-gray-100 py-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-6">Doctor Registration</h2>
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={doctorData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={doctorData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={doctorData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              type="text"
              name="phone"
              value={doctorData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          {/* Registration ID */}
          <div className="mb-4">
            <label htmlFor="registrationId" className="block text-sm font-medium text-gray-700">
              Registration ID (e.g., MMC/123456)
            </label>
            <input
              type="text"
              name="registrationId"
              value={doctorData.registrationId}
              onChange={handleChange}
              placeholder="MMC/123456"
              className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          {/* Certificate Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Certificate <span className="text-gray-500">(PDF, JPG, PNG)</span>
            </label>
            <div className="flex items-center gap-4">
              <label
                htmlFor="certificate"
                className="inline-block bg-blue-600 text-white font-medium py-2 px-5 rounded-lg cursor-pointer hover:bg-blue-700 transition duration-200"
              >
                Choose File
              </label>
              <input
                type="file"
                id="certificate"
                name="certificate"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleChange}
                className="hidden"
                required={!doctorData.certificate}
              />
              {doctorData.certificate && (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-800 font-medium">{doctorData.certificate.name}</span>
                  <a
                    href={URL.createObjectURL(doctorData.certificate)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800"
                    title="Preview Certificate"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 12s3.75-7.5 9.75-7.5S21.75 12 21.75 12s-3.75 7.5-9.75 7.5S2.25 12 2.25 12z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default DoctorSignup;
