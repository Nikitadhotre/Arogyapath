import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const genders = ["Male", "Female", "Other"];

const UserProfileEdit = () => {
  const navigate = useNavigate();

  const calculateAge = (dob) => {
    if (!dob) return "";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age >= 0 ? age.toString() : "";
  };

  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    dateOfBirth: "",
    gender: "",
    profilePicture: null,
    profilePicturePreview: "",
    bloodGroup: "",
    height: "",
    weight: "",
    telegramChatId: "",
    age: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setFormData((prev) => ({
        ...prev,
        fullName: user.fullname || "",
        phoneNumber: user.phone || "",
        dateOfBirth: user.dob ? user.dob.split("T")[0] : "",
        gender: user.gender || "",
        profilePicturePreview: user.profilePic || "",
        bloodGroup: user.bloodGroup || "",
        height: user.height || "",
        weight: user.weight || "",
        telegramChatId: user.telegramChatId || "",
      }));
    }
  }, []);

  useEffect(() => {
    if (formData.dateOfBirth) {
      const age = calculateAge(formData.dateOfBirth);
      setFormData((prev) => ({ ...prev, age }));
    } else {
      setFormData((prev) => ({ ...prev, age: "" }));
    }
  }, [formData.dateOfBirth]);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
    if (!formData.phoneNumber || formData.phoneNumber.toString().trim() === "") newErrors.phoneNumber = "Phone Number is required";
    if (!formData.dateOfBirth) newErrors.dateOfBirth = "Date of Birth is required";
    if (!formData.gender) newErrors.gender = "Gender is required";
    if (!formData.bloodGroup) newErrors.bloodGroup = "Blood Group is required";
    if (formData.height && isNaN(formData.height)) newErrors.height = "Height must be a number";
    if (formData.weight && isNaN(formData.weight)) newErrors.weight = "Weight must be a number";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profilePicture" && files && files[0]) {
      const file = files[0];
      setFormData((prev) => ({
        ...prev,
        profilePicture: file,
        profilePicturePreview: URL.createObjectURL(file),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    try {
      const token = localStorage.getItem("token") || localStorage.getItem("userToken");
      if (!token) {
        alert("User not authenticated. Please login.");
        navigate("/login");
        return;
      }

      const formPayload = new FormData();
      formPayload.append("fullName", formData.fullName);
      formPayload.append("phoneNumber", formData.phoneNumber);
      formPayload.append("dateOfBirth", formData.dateOfBirth);
      formPayload.append("gender", formData.gender);
      formPayload.append("bloodGroup", formData.bloodGroup);
      formPayload.append("height", formData.height);
      formPayload.append("weight", formData.weight);
      formPayload.append("telegramChatId", formData.telegramChatId);
      if (formData.profilePicture) {
        formPayload.append("profilePicture", formData.profilePicture);
      }

      const response = await fetch("http://localhost:8000/api/v1/users/profile", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          // Do not set Content-Type header when sending FormData; browser sets it automatically
        },
        body: formPayload,
      });

      const result = await response.json();

      if (response.ok) {
        localStorage.setItem("user", JSON.stringify(result));
        alert("Profile updated successfully.");
        navigate("/profile");
      } else {
        alert(result.message || "Failed to update profile.");
      }
    } catch (error) {
      alert("An error occurred while updating profile.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8 bg-white rounded shadow mt-8">
      <div className="">
        <form onSubmit={handleSubmit} className="space-y-6">
          <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>

          {/* Profile Picture Section */}
          <div>
            <h3 className="text-xl font-semibold mb-4 bg-gray-200 p-2 rounded">
              Profile Picture
            </h3>
            <div className="flex items-center space-x-4">
              <label
                htmlFor="profilePicture"
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-700 transition"
              >
                Choose File
              </label>
              <input
                type="file"
                id="profilePicture"
                name="profilePicture"
                accept="image/*"
                onChange={handleChange}
                className="hidden"
              />
              <span className="ml-2 text-gray-700">
                {formData.profilePicture
                  ? formData.profilePicture.name
                  : "No file chosen"}
              </span>
            </div>
            {formData.profilePicturePreview && (
              <img
                src={formData.profilePicturePreview}
                alt="Profile Preview"
                className="mt-2 max-w-xs border rounded"
              />
            )}
            <p className="text-sm text-gray-500 mt-1">
              Update or change your profile photo
            </p>
          </div>

          {/* Basic Information */}
          <div>
            <h3 className="text-xl font-semibold mb-4 bg-gray-200 p-2 rounded">
              Basic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div>
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-gray-700 font-medium mb-1"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring ${
                      errors.fullName ? "border-red-500" : ""
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Gender */}
                <div className="mt-4">
                  <label
                    htmlFor="gender"
                    className="block text-gray-700 font-medium mb-1"
                  >
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring ${
                      errors.gender ? "border-red-500" : ""
                    }`}
                  >
                    <option value="">Select Gender</option>
                    {genders.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  {errors.gender && (
                    <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
                  )}
                </div>

                {/* Height */}
                <div className="mt-4">
                  <label
                    htmlFor="height"
                    className="block text-gray-700 font-medium mb-1"
                  >
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    id="height"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring ${
                      errors.height ? "border-red-500" : ""
                    }`}
                  />
                  {errors.height && (
                    <p className="text-red-500 text-sm mt-1">{errors.height}</p>
                  )}
                </div>

                {/* Telegram Chat ID */}
                <div className="mt-6">
                  <label
                    htmlFor="telegramChatId"
                    className="block text-gray-700 font-medium mb-1"
                  >
                    Telegram Chat ID
                  </label>
                  <input
                    type="text"
                    id="telegramChatId"
                    name="telegramChatId"
                    value={formData.telegramChatId}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring"
                  />
                </div>

                {/* Date of Birth */}
                {/* <div className="mt-4">
                  <label
                    htmlFor="dateOfBirth"
                    className="block text-gray-700 font-medium mb-1"
                  >
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    id="dateOfBirth"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring ${
                      errors.dateOfBirth ? "border-red-500" : ""
                    }`}
                  />
                  {errors.dateOfBirth && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.dateOfBirth}
                    </p>
                  )}
                </div> */}

                {/* Age (read-only) */}
                {/* <div className="mt-4">
                  <label
                    htmlFor="age"
                    className="block text-gray-700 font-medium mb-1"
                  >
                    Age
                  </label>
                  <input
                    type="text"
                    id="age"
                    name="age"
                    value={formData.age}
                    readOnly
                    disabled
                    className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-100 cursor-not-allowed"
                  />
                </div> */}
              </div>

              {/* Right Column */}
              <div>
                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phoneNumber"
                    className="block text-gray-700 font-medium mb-1"
                  >
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring ${
                      errors.phoneNumber ? "border-red-500" : ""
                    }`}
                  />
                  {errors.phoneNumber && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>

                {/* Blood Group */}
                <div className="mt-4">
                  <label
                    htmlFor="bloodGroup"
                    className="block text-gray-700 font-medium mb-1"
                  >
                    Blood Group <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="bloodGroup"
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleChange}
                    className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring ${
                      errors.bloodGroup ? "border-red-500" : ""
                    }`}
                  >
                    <option value="">Select Blood Group</option>
                    {bloodGroups.map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                  {errors.bloodGroup && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.bloodGroup}
                    </p>
                  )}
                </div>

                {/* Weight */}
                <div className="mt-4">
                  <label
                    htmlFor="weight"
                    className="block text-gray-700 font-medium mb-1"
                  >
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    id="weight"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring ${
                      errors.weight ? "border-red-500" : ""
                    }`}
                  />
                  {errors.weight && (
                    <p className="text-red-500 text-sm mt-1">{errors.weight}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center mt-6">
            <button
              type="submit"
              disabled={submitting}
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition shadow-lg text-lg font-semibold"
            >
              {submitting ? "Updating..." : "Update Profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserProfileEdit;
